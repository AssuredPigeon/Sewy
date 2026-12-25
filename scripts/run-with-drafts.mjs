import { spawn } from 'node:child_process';

const action = process.argv[2] === 'build' ? 'build' : 'dev';
const isWindows = process.platform === 'win32';
const cmd = isWindows ? 'npx.cmd' : 'npx';

const child = spawn(cmd, ['astro', action], {
  stdio: 'inherit',
  shell: isWindows,
  env: {
    ...process.env,
    SHOW_LEGAL_DRAFTS: 'true',
  },
});

child.on('exit', (code) => {
  process.exit(code ?? 0);
});
