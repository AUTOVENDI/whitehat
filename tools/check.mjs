// npm run check
// Every automated gate, against the production build (brief section 9).
// Builds first unless --no-build is passed. Writes reports/summary.json.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';

const steps = [
  ['Build', 'npm', ['run', 'build']],
  ['Types', 'npx', ['astro', 'check']],
  ['Copy lint', 'node', ['tools/check-copy.mjs']],
  ['Links', 'node', ['tools/check-links.mjs']],
  ['Lime share', 'node', ['tools/check-lime.mjs']],
  // Line output for the console, and the JSON record in reports/e2e.json.
  ['Accessibility, behaviour and layout', 'npx', ['playwright', 'test', '--reporter=line,json']],
  ['Lighthouse', 'node', ['tools/check-lighthouse.mjs']],
];
const skipBuild = process.argv.includes('--no-build');
const results = [];
fs.rmSync('.outbox/test', { recursive: true, force: true });
for (const [name, cmd, args] of steps) {
  if (skipBuild && name === 'Build') continue;
  console.log(`\n=== ${name} ===`);
  const started = Date.now();
  const env = { ...process.env, PLAYWRIGHT_JSON_OUTPUT_NAME: 'reports/e2e.json' };
  const r = spawnSync(cmd, args, { stdio: 'inherit', shell: process.platform === 'win32', env });
  results.push({ gate: name, pass: r.status === 0, seconds: Math.round((Date.now() - started) / 1000) });
  if (name === 'Build' && r.status !== 0) break;
}
fs.mkdirSync('reports', { recursive: true });
fs.writeFileSync('reports/summary.json', JSON.stringify(results, null, 2));
console.log('\n=== Summary ===');
for (const r of results) console.log(`${r.pass ? 'pass' : 'FAIL'}  ${r.gate} (${r.seconds} s)`);
console.log('\nLaunch readiness is separate: npm run check:launch');
process.exit(results.every((r) => r.pass) ? 0 : 1);
