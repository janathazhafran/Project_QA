const { spawnSync } = require('child_process');
const path = require('path');

const args = process.argv.slice(2);
const mode = args[0] || 'initial';
const isOpenMode = mode === 'open';
const phase = mode === 'retest' ? 'retest' : 'initial';
const extraArgs = args.slice(1);

const cypressBin = path.join(
  __dirname,
  '..',
  'node_modules',
  '.bin',
  process.platform === 'win32' ? 'cypress.cmd' : 'cypress'
);

const childEnv = {
  ...process.env,
  REPORT_PHASE: phase
};
// Hapus ELECTRON_RUN_AS_NODE agar Cypress berjalan normal saat dipicu dari terminal IDE berbasis Electron
delete childEnv.ELECTRON_RUN_AS_NODE;

const cypressArgs = isOpenMode ? ['open', ...extraArgs] : ['run', ...extraArgs];
console.log(
  `[runner] Menjalankan Cypress mode "${isOpenMode ? 'open' : phase === 'retest' ? 'Retest' : 'Initial Run'}"`
);
const result = spawnSync(cypressBin, cypressArgs, {
  stdio: 'inherit',
  shell: process.platform === 'win32',
  env: childEnv
});

if (result.error) {
  console.error('[runner] Gagal menjalankan Cypress:', result.error.message);
  process.exit(1);
}

process.exit(result.status ?? 0);
