// Regression test for packs/engineering-specialists/hooks/worker-guard.mjs. No model calls, no network, no listed command is executed.
// Usage: node tools/test-worker-guard.mjs [path-to-worker-guard.mjs]     Exit 0 when every case behaves as expected.
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const guard = process.argv[2] || path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'packs', 'engineering-specialists', 'hooks', 'worker-guard.mjs');
const DENY = [
  'claude -p hi', 'claude.exe -p hi', 'claude;ls', 'claude|cat', 'claude&', 'claude>out.txt', '"claude" -p hi', '\\claude -p hi', '/usr/local/bin/claude -p hi',
  'cd src && claude -p x', 'FOO=1 claude -p x', 'echo hi; claude --version', 'echo hi | claude -p', 'x=$(claude -p hi)', 'x="$(claude -p hi)"', 'echo `claude -p hi`', '(claude -p hi)',
  'if true; then claude -p x; fi', 'for f in a; do claude -p $f; done',
  'cmd /c claude -p hi', 'cmd.exe //c "claude -p hi"', 'powershell -c "claude -p hi"', 'powershell -NoProfile -Command "claude -p hi"', 'bash -c "cd a && claude -p hi"', 'bash -lc "claude -p hi"', 'eval "claude -p hi"',
  'timeout 60 claude -p hi', 'nice -n 5 claude -p x', 'nohup claude -p x &', 'sudo -u bob claude', 'env -i A=1 claude -p x', 'xargs -I{} claude -p {}', 'find . -name a -exec claude -p {} ;', 'winpty claude',
  'echo "claude -p hi" | bash', 'bash <<< "claude -p hi"', 'bash <<EOF\nclaude -p hi\nEOF', 'cat <<EOF\n$(claude -p hi)\nEOF',
  'npx claude -p x', 'npx -y claude -p x', 'npx @anthropic-ai/claude-code -p hi', 'npx -y @anthropic-ai/claude-code@latest', 'npx --package=@anthropic-ai/claude-code claude', 'npx -c "claude -p x"',
  'bunx @anthropic-ai/claude-code -p hi', 'pnpm dlx @anthropic-ai/claude-code', 'yarn dlx @anthropic-ai/claude-code', 'npm exec -- claude -p x', 'pnpm claude',
  'node C:/Users/x/AppData/Roaming/npm/node_modules/@anthropic-ai/claude-code/cli.js -p hi', 'node ./vendor/claude-code/cli.js -p hi',
  'node -e "require(\'child_process\').execSync(\'claude -p hi\')"', 'python -c "import subprocess; subprocess.run([\'claude\', \'-p\'])"',
  'sudo -H claude -p hi', 'sudo -E -u bob claude', 'env -S "claude -p hi"', 'xargs -0 claude -p',
  'python - <<\'EOF\'\nimport subprocess\nsubprocess.run(["claude", "-p"])\nEOF', 'CMD="claude -p hi"; eval $CMD',
  'CMD="claude -p hi"; $CMD', 'CMD=claude; "$CMD" -p hi', 'strace -f claude -p hi', 'busybox sh -c "claude -p hi"', 'cross-env A=1 claude -p hi',
  'docker exec box claude -p hi', 'ssh host claude -p hi', 'tmux new-session -d "claude -p hi"',
];
const DENY_PS = [
  '& claude -p hi', '& "C:\\Users\\x\\AppData\\Roaming\\npm\\claude.cmd" -p hi', '& $env:APPDATA\\npm\\claude.cmd -p hi', '$r = claude -p hi', 'if ($x) { claude -p hi }',
  'Start-Process claude -ArgumentList "-p","hi"', 'Start-Process -FilePath claude -NoNewWindow', 'iex "claude -p hi"',
];
const ALLOW = [
  'git log --oneline', 'npm test', 'grep -rn claude docs/', 'grep -r claude src', 'grep -E "codex|claude" README.md', 'rg "claude -p" docs', 'echo claude is great', 'echo "run claude -p later"',
  'git commit -m "fix claude hook"', 'git commit -m "gate; claude -p is denied"', 'git commit -m "$(cat <<\'EOF\'\nfix: guard\nclaude -p is now seen (in words)\nEOF\n)"',
  "cat > notes.md <<'EOF'\nclaude -p hi\nEOF", 'which claude', 'command -v claude', 'where claude', 'man claude',
  'cat claude.md', 'cat CLAUDE.md && ls .claude', 'cd ~/.claude && ls', 'node scripts/claude-report.mjs', 'ls node_modules/@anthropic-ai/claude-code',
  'grep -rn "@anthropic-ai/claude-code" package.json', 'npm view @anthropic-ai/claude-code version', 'find . -name claude', 'ls # claude -p hi', 'docker ps --filter name=claude', 'pnpm add claude-helper', 'MSG="claude is great"; echo $MSG', "python - <<'EOF'\nprint('claude')\nEOF",
];
const ALLOW_PS = ['Select-String -Pattern "claude" -Path docs\\a.md', "$m = @'\nclaude -p hi\n'@\nSet-Content a.txt $m", 'Get-Command claude'];

const ask = (command, tool_name, extra = { agent_id: 'a1' }) => new Promise((resolve) => {
  const c = spawn(process.execPath, [guard]);
  let out = '';
  c.stdout.on('data', (d) => (out += d));
  c.on('close', (code) => resolve({ denied: out.includes('"deny"'), code }));
  c.stdin.end(extra === null ? 'null' : JSON.stringify({ ...extra, tool_name, tool_input: { command } }));
});
const cases = [
  ...DENY.map((c) => [c, 'Bash', true]), ...DENY_PS.map((c) => [c, 'PowerShell', true]),
  ...ALLOW.map((c) => [c, 'Bash', false]), ...ALLOW_PS.map((c) => [c, 'PowerShell', false]),
];
const results = [];
for (let i = 0; i < cases.length; i += 8) results.push(...await Promise.all(cases.slice(i, i + 8).map(([c, t]) => ask(c, t))));
const miss = cases.flatMap(([c, , want], i) => (results[i].denied === want && results[i].code === 0 ? [] : [`${want ? 'should deny ' : 'should allow'}: ${JSON.stringify(c)}`]));
const lead = await ask('claude -p hi', 'Bash', {});
if (lead.denied) miss.push('the lead must not be affected');
const empty = await ask('', 'Bash', null);
if (empty.denied || empty.code !== 0) miss.push('input "null" must exit 0 quietly');
for (const m of miss) console.log('FAIL ' + m);
const total = cases.length + 2;
console.log(`${total - miss.length} of ${total} worker-guard cases behaved as expected (tools/test-worker-guard.mjs)`);
process.exit(miss.length ? 1 : 0);
