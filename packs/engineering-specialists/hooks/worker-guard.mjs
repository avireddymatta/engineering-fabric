// PreToolUse hook for Bash and PowerShell. Denies a shell command that launches another Claude process,
// but only when the call comes from a subagent (the input carries agent_id). The lead is never affected.
// Claude is looked for only where a shell would run it (the command position of each part, behind the usual
// wrappers, package runners and nested shells), so naming it as data (grep, echo, a commit message) is allowed.
// A tripwire, not a sandbox: a name built from variables, decoding or a script file is not seen.
// Reads the hook input from stdin, prints a deny decision or nothing. No network, no file writes.
if (/^(off|0|false)$/i.test(process.env.FABRIC_WORKER_GUARD || '')) process.exit(0);   // opt-out
let raw = '';
process.stdin.on('data', d => (raw += d));
process.stdin.on('end', () => {
  let input;
  try { input = JSON.parse(raw); } catch { process.exit(0); }
  if (!input || !input.agent_id) process.exit(0);             // the lead: allow
  const cmd = String((input.tool_input && input.tool_input.command) || '');
  if (!launches(cmd, input.tool_name === 'PowerShell', 0)) process.exit(0);
  process.stdout.write(JSON.stringify({
    hookSpecificOutput: {
      hookEventName: 'PreToolUse',
      permissionDecision: 'deny',
      permissionDecisionReason: 'Workers do not start other agents or Claude processes (worker-contract clause W4). Return NEEDS-DECISION to the lead if this is needed.'
    }
  }) + '\n');
});

const PKG = /@anthropic-ai[\\/]claude-code|claude-code[\\/](cli(\.m?js)?|bin[\\/]claude)/i;
const base = (w) => w.replace(/^.*[\\/]/, '').toLowerCase().replace(/\.(exe|cmd|bat|ps1)$/, '');
const isClaude = (w) => base(w.replace(/(?<=.)@[^@\\/]*$/, '')) === 'claude' || PKG.test(w);
// code that starts a process called claude, as written for node or python
const SPAWNS = /\b(exec|execSync|execFile|execFileSync|spawn|spawnSync|system|popen|Popen|run|call|check_output|check_call)\s*\(\s*\[?\s*["'`](claude(\.cmd|\.exe)?["'`\s]|[^"'`]*claude-code)/;
const SHELLS = new Set(['bash', 'sh', 'zsh', 'dash', 'powershell', 'pwsh']);
const KEYWORDS = new Set(['then', 'do', 'else', 'elif', 'if', 'while', 'until', '!', '{', '}', 'coproc']);
// wrapper -> options that take a value
const WRAPPERS = {
  exec: ['-a'], sudo: ['-u', '-g', '-h', '-p', '-C', '-r', '-t'], doas: ['-u'], env: ['-u', '-C'], nohup: [], time: ['-o', '-f'],
  timeout: ['-s', '-k', '--signal', '--kill-after'], nice: ['-n'], ionice: ['-c', '-n'], stdbuf: ['-i', '-o', '-e'], setsid: [], winpty: [],
  xargs: ['-I', '-n', '-P', '-L', '-d', '-a', '-E', '-s'], command: [], builtin: [], call: [], chronic: [], unbuffer: [], wsl: ['-d', '-u'],
  watch: ['-n'], flock: ['-w'], strace: ['-e', '-o', '-p'], busybox: [], caffeinate: [], 'cross-env': [], runuser: ['-u'], parallel: ['-j'], start: ['/d'], 'start-process': ['-workingdirectory', '-argumentlist', '-windowstyle', '-verb'], saps: [],
};

// Splits a command line into simple commands (arrays of unquoted words) and the command substitutions in it.
function parse(cmd, ps) {
  const segs = [], subs = [];
  let words = [], w = null, redirect = null, piped = false, hereString = '';
  const add = (s) => { w = (w === null ? '' : w) + s; };
  const word = () => {
    if (w !== null) { if (redirect === '<<<') hereString = w; else if (!redirect) words.push(w); redirect = null; }
    w = null;
  };
  const end = (pipe) => {
    word(); redirect = null;
    if (words.length || hereString) segs.push({ words, piped, hereString });
    words = []; hereString = ''; piped = pipe;
  };
  const closing = (i) => {                                    // index of the ")" that closes the "(" at i
    for (let d = 0, q = ''; i < cmd.length; i++) {
      const c = cmd[i];
      if (q) { if (c === q) q = ''; }
      else if (c === '"' || c === "'") q = c;
      else if (c === '(') d++;
      else if (c === ')' && --d === 0) return i;
    }
    return cmd.length;
  };
  const substitution = (i) => {                               // returns the last index used, or -1
    if (cmd[i] === '$' && cmd[i + 1] === '(') { const j = closing(i + 1); subs.push(cmd.slice(i + 2, j)); return j; }
    if (cmd[i] === '`' && !ps) { const j = cmd.indexOf('`', i + 1); if (j > i) { subs.push(cmd.slice(i + 1, j)); return j; } }
    return -1;
  };
  for (let i = 0; i < cmd.length; i++) {
    const c = cmd[i];
    const s = substitution(i);
    if (s >= 0) { add('$()'); i = s; continue; }
    if (c === "'") { const j = cmd.indexOf("'", i + 1), k = j < 0 ? cmd.length : j; add(cmd.slice(i + 1, k)); i = k; }
    else if (c === '"') {
      add('');
      for (i++; i < cmd.length && cmd[i] !== '"'; i++) {
        const t = substitution(i);
        if (t >= 0) { add('$()'); i = t; }
        else if (cmd[i] === (ps ? '`' : '\\') && '"\\$`'.includes(cmd[i + 1] || ' ')) add(cmd[++i]);
        else add(cmd[i]);
      }
    } else if ((ps ? c === '`' : c === '\\') && /[\s"';&|()<>#]/.test(cmd[i + 1] || '')) {
      i++; if (cmd[i] !== '\n' && cmd[i] !== '\r') add(cmd[i]);
    } else if (c === '#' && w === null) { while (i + 1 < cmd.length && cmd[i + 1] !== '\n') i++; }
    else if (c === ' ' || c === '\t' || c === '\r') word();
    else if (c === '<' || c === '>' || (c === '&' && cmd[i + 1] === '>')) {
      if (w !== null && /^\d$/.test(w)) w = null;
      word();
      let op = c;
      while (/[<>&]/.test(cmd[i + 1] || '')) op += cmd[++i];
      redirect = op;
    } else if (c === '\n' || c === ';') end(false);
    else if (c === '|') { if (cmd[i + 1] === '|') { i++; end(false); } else end(true); }
    else if (c === '&') { if (cmd[i + 1] === '&') i++; end(false); }
    else if (c === '(' || c === ')' || (ps && (c === '{' || c === '}'))) end(piped);
    else add(c);
  }
  end(false);
  return { segs, subs };
}

// Heredoc and here-string bodies are data, unless a shell reads them.
function stripHeredocs(cmd, ps, depth) {
  let inner = false;
  const substitutes = (body) => parse(body.replace(/["']/g, ' '), ps).subs.some((s) => launches(s, ps, depth + 1));
  const text = cmd
    .replace(/@(["'])[ \t]*\r?\n([\s\S]*?)\r?\n\1@/g, (m, q, body) => { if (q === '"' && substitutes(body)) inner = true; return "''"; })
    .replace(/^(.*?)(?<!<)<<(?!<)-?[ \t]*(["']?)\\?([A-Za-z_]\w*)\2(.*)\r?\n([\s\S]*?)^[ \t]*\3[ \t]*\r?$/gm, (m, before, q, tag, after, body) => {
      const reader = (before + ' ' + after).split(/[;&(]|\$\(/).pop().trim().split(/\s+/);
      if (reader.some((t) => SHELLS.has(base(t)))) { if (launches(body, ps, depth + 1)) inner = true; }
      else if ((reader.some((t) => /^(node|python[\d.]*|py)$/.test(base(t))) && SPAWNS.test(body)) || (!q && substitutes(body))) inner = true;
      return `${before}${after}`;
    });
  return { text, inner };
}

function launches(cmd, ps, depth) {
  if (depth > 5) return false;
  const h = stripHeredocs(cmd, ps, depth);
  if (h.inner) return true;
  const { segs, subs } = parse(h.text, ps);
  if (subs.some((s) => launches(s, ps, depth + 1))) return true;
  const set = {};
  return segs.some((seg, i) => {
    for (const w of seg.words) { const m = w.match(/^([A-Za-z_]\w*)=([\s\S]*)$/); if (m) set[m[1]] = m[2]; }
    const value = (w) => set[(w.match(/^\$\{?([A-Za-z_]\w*)\}?$/) || [])[1]];
    if (seg.words[0] === 'eval') seg = { ...seg, words: seg.words.map((w) => value(w) ?? w) };
    else if (value(seg.words[0] || '')) seg = { ...seg, words: [...value(seg.words[0]).split(/\s+/), ...seg.words.slice(1)] };
    return runs(seg, segs[i - 1], ps, depth);
  });
}

function runs(seg, previous, ps, depth) {
  const again = (s, asPs = ps) => launches(s, asPs, depth + 1);
  let t = seg.words.slice();
  for (let guard = 0; guard < 12 && t.length; guard++) {
    while (t.length && (KEYWORDS.has(t[0]) || /^[A-Za-z_]\w*\+?=/.test(t[0]))) t.shift();
    if (/^\$[\w:]+$/.test(t[0] || '') && t[1] === '=') t = t.slice(2);          // PowerShell: $x = claude
    else if (/^\$[\w:]+=/.test(t[0] || '')) t[0] = t[0].replace(/^[^=]*=/, '');
    if (!t.length) return false;
    const head = t[0], name = base(head), args = t.slice(1);
    if (isClaude(head)) return true;
    if (Object.hasOwn(WRAPPERS, name)) {
      if (name === 'command' && /^-[vV]$/.test(args[0] || '')) return false;
      t = args;
      const file = t.findIndex((x) => /^-filepath$/i.test(x));
      if (file >= 0) { t = t.slice(file + 1); continue; }
      while (t.length && (t[0] === '' || /^-|^\/[a-z]+$|^\d+(\.\d+)?[smhd]?$|^[A-Za-z_]\w*=/i.test(t[0]))) {
        const flag = t.shift();
        if (name === 'env' && flag === '-S') return again(t.join(' '));
        if (WRAPPERS[name].includes(name.startsWith('start') ? flag.toLowerCase() : flag)) t.shift();
      }
      if (name === 'flock') t.shift();
      if (name === 'start' && t.length > 1 && /\s/.test(t[0])) t.shift();      // start "window title" program
      continue;
    }
    if (name === 'eval' || name === 'iex' || name === 'invoke-expression') return again(args.join(' '));
    if (name === 'cmd') { const i = args.findIndex((x) => /^\/{1,2}[ck]$/i.test(x)); return i >= 0 && again(args.slice(i + 1).join(' '), false); }
    if (name === 'su' || name === 'script') { const i = args.indexOf('-c'); return i >= 0 && again(args[i + 1] || ''); }
    if (name === 'ssh' || name === 'tmux' || name === 'screen') return args.some(isClaude) || args.some((x) => /\s/.test(x) && again(x));
    if (name === 'docker' || name === 'podman') return /^(exec|run)$/.test(args[0] || '') && args.slice(2).some((x) => isClaude(x) || (/\s/.test(x) && again(x)));
    if (name === 'find') { const i = args.findIndex((x) => /^-(exec|execdir|ok|okdir)$/.test(x)); if (i < 0) return false; t = args.slice(i + 1); continue; }
    if (SHELLS.has(name)) {
      const isPs = name === 'powershell' || name === 'pwsh';
      const i = args.findIndex((x) => (isPs ? /^-c(o(m(m(a(n(d)?)?)?)?)?)?$/i : /^-[a-z]*c$/).test(x));
      if (i >= 0) return again(isPs ? args.slice(i + 1).join(' ') : args[i + 1] || '', isPs);
      const rest = args.filter((x, k) => !x.startsWith('-') && !/^-(executionpolicy|ep|version|windowstyle)$/i.test(args[k - 1] || ''));
      if (rest.length) return isClaude(rest[0]) || (isPs && again(rest.join(' '), true));
      // a shell that reads its commands from a here-string or the pipe
      if (seg.hereString) return again(seg.hereString, isPs);
      return !!(seg.piped && previous && /^(echo|printf|write-output)$/.test(base(previous.words[0] || '')) && again(previous.words.slice(1).join(' '), isPs));
    }
    if (name === 'node' || (name === 'bun' && args[0] !== 'x' && args[0] !== 'run') || name === 'deno' || /^(python[\d.]*|py)$/.test(name)) {
      const script = args.findIndex((x) => !x.startsWith('-'));
      const i = args.findIndex((x) => /^(-e|-c|-p|--eval|--print)$/.test(x));
      if (i >= 0 && (script < 0 || i < script)) return SPAWNS.test(args[i + 1] || '');
      const first = args[script];
      return !!first && (PKG.test(first) || (name === 'bun' && isClaude(first)));
    }
    let rest = null;
    if (name === 'npx' || name === 'bunx' || name === 'pnpx') rest = args;
    else if (['npm', 'pnpm', 'yarn', 'bun', 'corepack'].includes(name)) {
      if (name === 'corepack') { t = args; continue; }
      let k = 0; while (/^-/.test(args[k] || '')) k++;
      const sub = (args[k] || '').toLowerCase();
      if (sub === 'dlx' || sub === 'exec' || sub === 'x') rest = args.slice(k + 1);
      else if (sub === 'run') return isClaude(args[k + 1] || '');
      else return name !== 'npm' && isClaude(sub);                             // pnpm claude, yarn claude
    }
    if (!rest) return false;
    for (let k = 0; k < rest.length; k++) {
      const a = rest[k];
      if (a === '-c' || a === '--call') return again(rest[k + 1] || '');
      if (a === '-p' || a === '--package') { if (isClaude(rest[++k] || '')) return true; }
      else if (a.startsWith('--package=')) { if (isClaude(a.slice(10))) return true; }
      else if (!a.startsWith('-')) return isClaude(a);
    }
    return false;
  }
  return false;
}
