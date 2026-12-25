import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const vercelPath = path.join(root, 'vercel.json');
const siteConfigPath = path.join(root, 'src', 'config', 'site.ts');

const errors = [];

if (!fs.existsSync(distDir)) {
  console.error('ERROR: dist/ directory not found. Run npm run build first.');
  process.exit(1);
}

// 1. Verify single source of truth for DISCORD_INVITE_URL across site.ts and vercel.json
const siteConfig = fs.readFileSync(siteConfigPath, 'utf8');
const urlMatch = siteConfig.match(/DISCORD_INVITE_URL\s*=\s*['"]([^'"]+)['"]/s);
if (!urlMatch) {
  errors.push('Could not extract DISCORD_INVITE_URL from src/config/site.ts');
} else {
  const expectedUrl = urlMatch[1];
  const vercelJson = JSON.parse(fs.readFileSync(vercelPath, 'utf8'));
  const inviteRedirects = (vercelJson.redirects ?? []).filter(
    (r) => r.source === '/invite' || r.source === '/en/invite',
  );
  if (inviteRedirects.length < 2) {
    errors.push('vercel.json must define 307 redirects for both /invite and /en/invite');
  }
  for (const redirect of inviteRedirects) {
    if (redirect.statusCode !== 307) {
      errors.push(`Redirect ${redirect.source} must use statusCode 307 (got ${redirect.statusCode})`);
    }
    if (redirect.destination !== expectedUrl) {
      errors.push(`Redirect ${redirect.source} destination drifts from DISCORD_INVITE_URL`);
    }
  }
}

// 2. Recursively gather HTML files in dist/
function walkHtml(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkHtml(full));
    } else if (entry.name.endsWith('.html')) {
      results.push(full);
    }
  }
  return results;
}

const allowedVirtualRoutes = new Set(['/invite', '/en/invite']);
const draftNoindexRoutes = [
  'privacy/index.html',
  'terms/index.html',
  'en/privacy/index.html',
  'en/terms/index.html',
];

function resolveLocalTarget(rawPath) {
  const clean = rawPath.split('#')[0].split('?')[0];
  if (!clean || clean === '/') {
    return fs.existsSync(path.join(distDir, 'index.html'));
  }
  if (allowedVirtualRoutes.has(clean.replace(/\/$/, ''))) {
    return true;
  }
  const rel = clean.replace(/^\/+/, '');
  const direct = path.join(distDir, rel);
  const asIndex = path.join(distDir, rel, 'index.html');
  const asHtml = path.join(distDir, `${rel}.html`);
  return (
    (fs.existsSync(direct) && fs.statSync(direct).isFile()) ||
    fs.existsSync(asIndex) ||
    fs.existsSync(asHtml)
  );
}

const htmlFiles = walkHtml(distDir);
let checkedRefs = 0;

for (const file of htmlFiles) {
  const relFile = path.relative(distDir, file).replace(/\\/g, '/');
  const content = fs.readFileSync(file, 'utf8');

  // Check draft legal pages enforce noindex, nofollow
  if (draftNoindexRoutes.includes(relFile)) {
    if (!/name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(content)) {
      errors.push(`Draft legal page ${relFile} is missing meta robots noindex`);
    }
  }

  // Extract internal href and src attributes (skipping external, mailto, tel, data, anchor-only)
  const attrRegex = /\b(?:href|src)=["'](\/[^"']*)["']/g;
  let match;
  while ((match = attrRegex.exec(content)) !== null) {
    const target = match[1];
    if (target.startsWith('//')) continue;
    checkedRefs += 1;
    if (!resolveLocalTarget(target)) {
      errors.push(`Broken internal reference in ${relFile}: ${target}`);
    }
  }
}

if (errors.length > 0) {
  console.error(`Site verification FAILED (${errors.length} issue(s)):`);
  for (const err of errors) console.error(`  - ${err}`);
  process.exit(1);
}

console.log(
  `Site verification OK: ${htmlFiles.length} HTML pages, ${checkedRefs} internal references, invite 307 parity & draft noindex verified.`,
);
