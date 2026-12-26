import fs from 'node:fs';
import path from 'node:path';
import { isLegalDraftsEnabled, resolveSiteUrl } from '../src/config/env.mjs';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const vercelPath = path.join(root, 'vercel.json');
const siteConfigPath = path.join(root, 'src', 'config', 'site.ts');
const expectedSiteUrl = resolveSiteUrl();
const draftsEnabled = isLegalDraftsEnabled();

const errors = [];

if (!fs.existsSync(distDir)) {
  console.error('ERROR: dist/ directory not found. Run npm run build first.');
  process.exit(1);
}

// 1. Verify single source of truth for DISCORD_INVITE_URL and DISCORD_COMMUNITY_URL across site.ts and vercel.json
const siteConfig = fs.readFileSync(siteConfigPath, 'utf8');
const vercelJson = JSON.parse(fs.readFileSync(vercelPath, 'utf8'));

const redirectContracts = [
  {
    constName: 'DISCORD_INVITE_URL',
    sources: ['/invite', '/en/invite'],
  },
  {
    constName: 'DISCORD_COMMUNITY_URL',
    sources: ['/discord', '/en/discord'],
  },
];

for (const contract of redirectContracts) {
  const regex = new RegExp(`${contract.constName}\\s*=\\s*['"]([^'"]+)['"]`, 's');
  const urlMatch = siteConfig.match(regex);
  if (!urlMatch) {
    errors.push(`Could not extract ${contract.constName} from src/config/site.ts`);
    continue;
  }
  const expectedUrl = urlMatch[1];
  const matchedRedirects = (vercelJson.redirects ?? []).filter((r) =>
    contract.sources.includes(r.source),
  );
  if (matchedRedirects.length !== contract.sources.length) {
    errors.push(
      `vercel.json must define 307 redirects for ${contract.sources.join(' and ')}`,
    );
  }
  for (const redirect of matchedRedirects) {
    if (redirect.statusCode !== 307) {
      errors.push(
        `Redirect ${redirect.source} must use statusCode 307 (got ${redirect.statusCode})`,
      );
    }
    if (redirect.destination !== expectedUrl) {
      errors.push(
        `Redirect ${redirect.source} destination drifts from ${contract.constName}`,
      );
    }
  }
}

// 2. Verify robots.txt and sitemap-index.xml match resolved SITE_URL
const robotsPath = path.join(distDir, 'robots.txt');
if (!fs.existsSync(robotsPath)) {
  errors.push('Missing dist/robots.txt');
} else {
  const robots = fs.readFileSync(robotsPath, 'utf8');
  const expectedSitemapLine = `Sitemap: ${expectedSiteUrl}/sitemap-index.xml`;
  if (!robots.includes(expectedSitemapLine)) {
    errors.push(`dist/robots.txt missing expected line: "${expectedSitemapLine}"`);
  }
}

const sitemapIndexPath = path.join(distDir, 'sitemap-index.xml');
if (!fs.existsSync(sitemapIndexPath)) {
  errors.push('Missing dist/sitemap-index.xml');
} else {
  const sitemapXml = fs.readFileSync(sitemapIndexPath, 'utf8');
  if (!sitemapXml.includes(`${expectedSiteUrl}/sitemap-0.xml`)) {
    errors.push(`dist/sitemap-index.xml does not reference ${expectedSiteUrl}/sitemap-0.xml`);
  }
}

// 3. Verify canonical, og:url, and hreflang in dist/index.html match expectedSiteUrl
const homeHtmlPath = path.join(distDir, 'index.html');
if (fs.existsSync(homeHtmlPath)) {
  const homeHtml = fs.readFileSync(homeHtmlPath, 'utf8');
  if (!homeHtml.includes(`rel="canonical" href="${expectedSiteUrl}/"`)) {
    errors.push(`dist/index.html canonical does not match ${expectedSiteUrl}/`);
  }
  if (!homeHtml.includes(`property="og:url" content="${expectedSiteUrl}/"`)) {
    errors.push(`dist/index.html og:url does not match ${expectedSiteUrl}/`);
  }
  if (!homeHtml.includes(`hreflang="en" href="${expectedSiteUrl}/en/"`)) {
    errors.push(`dist/index.html hreflang="en" does not match ${expectedSiteUrl}/en/`);
  }
}

// 4. Recursively gather HTML files in dist/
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

const allowedVirtualRoutes = new Set(['/invite', '/en/invite', '/discord', '/en/discord']);
const draftLegalRoutes = [
  'privacy/index.html',
  'terms/index.html',
  'en/privacy/index.html',
  'en/terms/index.html',
];
const draftLegalHrefs = new Set(['/privacy', '/terms', '/en/privacy', '/en/terms']);

// Enforce production draft hiding OR local draft noindex
for (const relDraft of draftLegalRoutes) {
  const exists = fs.existsSync(path.join(distDir, relDraft));
  if (!draftsEnabled && exists) {
    errors.push(`Draft legal page MUST NOT be emitted in production build: ${relDraft}`);
  }
  if (draftsEnabled && !exists) {
    errors.push(`Expected draft legal page missing when SHOW_LEGAL_DRAFTS=true: ${relDraft}`);
  }
}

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

  if (draftsEnabled && draftLegalRoutes.includes(relFile)) {
    if (!/name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(content)) {
      errors.push(`Draft legal page ${relFile} is missing meta robots noindex`);
    }
  }

  const attrRegex = /\b(?:href|src)=["'](\/[^"']*)["']/g;
  let match;
  while ((match = attrRegex.exec(content)) !== null) {
    const target = match[1];
    if (target.startsWith('//')) continue;
    checkedRefs += 1;

    const normalizedTarget = target.split('#')[0].split('?')[0].replace(/\/$/, '');
    if (!draftsEnabled && draftLegalHrefs.has(normalizedTarget)) {
      errors.push(`Production HTML ${relFile} must not link to unpublished draft: ${target}`);
      continue;
    }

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
  `Site verification OK (drafts=${draftsEnabled}, site=${expectedSiteUrl}): ${htmlFiles.length} HTML pages, ${checkedRefs} internal references, invite & discord 307 parity & SEO coherence verified.`,
);
