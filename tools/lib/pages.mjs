// Every page in a build, as URL paths, and a helper that runs a preview
// server around a task.
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import net from 'node:net';

export function listPages(dir = 'dist', { includeUnlisted = true } = {}) {
  const out = [];
  const walk = (d) => {
    for (const entry of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, entry.name);
      if (entry.isDirectory()) {
        if (['_astro', 'og', 'media', 'fonts', 'brand', '.well-known'].includes(entry.name)) continue;
        walk(p);
      } else if (entry.name === 'index.html') {
        const rel = path.relative(dir, d).split(path.sep).join('/');
        out.push(rel ? `/${rel}/` : '/');
      }
    }
  };
  walk(dir);
  if (fs.existsSync(path.join(dir, '404.html'))) out.push('/404.html');
  const unlisted = ['/style-guide/', '/contact/sent/', '/capability-statement/sent/'];
  return out
    .filter((p) => includeUnlisted || !unlisted.includes(p))
    .sort((a, b) => (a === '/' ? -1 : b === '/' ? 1 : a.localeCompare(b)));
}

export async function freePort() {
  return new Promise((resolve) => {
    const srv = net.createServer();
    srv.listen(0, () => {
      const { port } = srv.address();
      srv.close(() => resolve(port));
    });
  });
}

export async function withServer(dir, fn, env = {}) {
  const port = await freePort();
  const child = spawn(process.execPath, ['tools/serve.mjs', '--dir', dir, '--port', String(port)], {
    env: { ...process.env, ...env },
    stdio: ['ignore', 'pipe', 'inherit'],
  });
  await new Promise((resolve, reject) => {
    child.stdout.on('data', (d) => d.toString().includes('Serving') && resolve());
    child.on('exit', (code) => reject(new Error(`server exited ${code}`)));
  });
  try {
    return await fn(`http://localhost:${port}`);
  } finally {
    child.kill();
  }
}

export function pageName(p) {
  return p === '/' ? 'home' : p.replace(/^\/|\/$/g, '').replace(/\.html$/, '').replace(/\//g, '-');
}
