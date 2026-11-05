// node tools/with-env.mjs KEY=value [KEY=value...] -- command [args]
// Sets environment variables on any OS, then runs the command.
import { spawnSync } from 'node:child_process';

const args = process.argv.slice(2);
const split = args.indexOf('--');
const env = { ...process.env };
for (const pair of args.slice(0, split)) {
  const i = pair.indexOf('=');
  env[pair.slice(0, i)] = pair.slice(i + 1);
}
const [cmd, ...rest] = args.slice(split + 1);
const result = spawnSync(cmd, rest, { stdio: 'inherit', env, shell: process.platform === 'win32' });
process.exit(result.status ?? 1);
