// Shared by the regression tests. FABRIC_ROOT points the same tests at another checkout (used to show they fail on old code).
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(process.env.FABRIC_ROOT || path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..'));
export const at = (...p) => path.join(ROOT, ...p);
export function tmp(t, name = 'fab') {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), name + '-'));
  t.after(() => fs.rmSync(d, { recursive: true, force: true, maxRetries: 3 }));
  return d;
}
export const write = (file, data) => { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, data); return file; };
export const run = (cmd, args, opts = {}) => spawnSync(cmd, args, { encoding: 'utf8', timeout: 30000, ...opts });
export const node = (args, opts = {}) => run(process.execPath, args, opts);
export function runAsync(cmd, args, { input, ...opts } = {}) {
  return new Promise((resolve) => {
    const c = spawn(cmd, args, { timeout: 30000, ...opts });
    let stdout = '', stderr = '';
    c.stdout.on('data', (d) => (stdout += d));
    c.stderr.on('data', (d) => (stderr += d));
    c.on('error', (e) => resolve({ status: null, stdout, stderr: String(e) }));
    c.on('close', (status) => resolve({ status, stdout, stderr }));
    c.stdin.end(input || '');
  });
}
// Git Bash on Windows (a bare "bash" there may be the WSL launcher); bash elsewhere.
export function sh() {
  if (process.platform !== 'win32') return 'bash';
  const core = run('git', ['--exec-path']).stdout.trim();
  return path.resolve(core, '..', '..', '..', 'bin', 'bash.exe');
}
