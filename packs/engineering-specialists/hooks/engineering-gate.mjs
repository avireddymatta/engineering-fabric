// PreToolUse hook: a consistency gate for the lead session. It makes the engineering-workflow procedure
// something the harness checks, not something the model may forget. It never classifies the task itself.
//
// Mode (first argument): "levels" or "content".
//   Rule 1 (levels mode only): the first source-file change must come after the model has stated its levels line
//                  ("Levels A2/C0/D0 (T2): ..."). Denies once if not. Content mode drops it: measured on a one-line
//                  message change it cost 6 tool calls against 2 for no gain, and rule 3 already catches risky content.
//   Rule 2 (both): if a stated assurance is 1 or more, at least one depth skill must have been loaded
//                  (security, testing, database-change, ...). Denies once if not.
//   Rule 3 (content only): if the change itself touches a risk area (tenant/access, money, approval, schema, AI calls, KPIs or forecasts)
//                  and the matching skill is not loaded, denies once and names the skill.
// Each rule denies at most once per session, so it can never loop. Subagents (workers) are never gated.
// Reads the hook input and the session transcript; writes only a small state file in the OS temp folder.
// OFF by default. It runs only with FABRIC_GATE=on (FABRIC_GATE=off, or unset, does nothing).
// Never counted as a source change: paths outside the project, temp folders, and document, HTML, CSS, SVG and slide files.
// Set FABRIC_GATE_LOG=<file> to append one decision line per call (no file contents are logged).
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// The short "Before you write the change" card of a skill, read from the plugin itself so the skill stays the only source.
function card(skillName) {
  try {
    const p = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'skills', skillName, 'SKILL.md');
    const m = fs.readFileSync(p, 'utf8').replace(/\r/g, '').match(/## Before you write the change\n([\s\S]*?)(\n## |$)/);
    return m ? m[1].trim().slice(0, 1100) : '';
  } catch { return ''; }
}

if (!/^on$/i.test(process.env.FABRIC_GATE || '')) process.exit(0);          // opt-in: set FABRIC_GATE=on
// Files a change to which is never gated.
const NOT_SOURCE = /\.(md|mdx|txt|rst|adoc|csv|log|docx?|odt|rtf|pdf|xlsx?|html?|css|scss|less|svg|pptx?|odp|key)$/i;
function ignorable(target, root, cwd) {
  if (/^(\/dev\/(null|stdout|stderr)|nul|\$null)$/i.test(target)) return true;
  if (/^(\$\{?(env:)?(TEMP|TMP|TMPDIR)\b|%(TEMP|TMP)%)/i.test(target)) return true;
  if (NOT_SOURCE.test(target)) return true;
  if (/[$%*?]/.test(target)) return false;                      // cannot tell where it goes: count it
  let t = target.replace(/^~(?=$|[\\/])/, os.homedir());
  if (process.platform === 'win32') t = t.replace(/^\/([a-z])\//i, '$1:/');   // Git Bash /d/x
  const abs = path.resolve(cwd || '.', t);
  const inside = (dir) => { const r = path.relative(dir, abs); return r !== '..' && !r.startsWith('..' + path.sep) && !path.isAbsolute(r) ? r : null; };
  if (root) {
    const r = inside(path.resolve(root));
    return r === null || /(^|[\\/])\.?(tmp|temp)[\\/]/i.test(r);
  }
  return /^\/(var\/)?tmp\//.test(target) || (path.isAbsolute(t) && inside(os.tmpdir()) !== null);
}

// The files a shell command writes; null stands for "writes something, target unknown". Quoted text is data.
function writeTargets(cmd, depth) {
  const out = [];
  const text = cmd.replace(/^(.*?<<-?\s*(["']?)([A-Za-z_]\w*)\2.*)\r?\n[\s\S]*?^\s*\3\s*$/gm, '$1');   // heredoc bodies are data
  const segs = [[]];
  for (const m of text.matchAll(/"((?:\\.|[^"\\])*)"|'([^']*)'|(\d?>>?&?\d?|&>>?)|(&&|\|\||[;|\n()]|&)|([^\s"';&|()<>]+)|<+/g)) {
    const seg = segs[segs.length - 1];
    if (m[1] !== undefined || m[2] !== undefined) seg.push({ w: m[1] ?? m[2] });
    else if (m[3]) { if (!/&\d$/.test(m[3])) seg.push({ redirect: true }); }
    else if (m[4]) segs.push([]);
    else if (m[5]) seg.push({ w: m[5] });
  }
  for (const seg of segs) {
    const words = [];
    for (let i = 0; i < seg.length; i++) {
      if (!seg[i].redirect) words.push(seg[i].w);
      else if (i && /[-=]$/.test(seg[i - 1].w || '')) continue;            // "->" and "=>" are not redirects
      else { const n = seg[++i]; out.push(n && n.w !== undefined ? n.w : null); }
    }
    while (words.length && /^([A-Za-z_]\w*=|(sudo|env|time|nohup|command)$)/.test(words[0])) words.shift();
    if (!words.length) continue;
    const name = words[0].replace(/^.*[\\/]/, '').toLowerCase().replace(/\.exe$/, '');
    const args = words.slice(1), plain = args.filter((a) => !a.startsWith('-'));
    const value = (...flags) => { const i = args.findIndex((a) => flags.includes(a.toLowerCase())); return i >= 0 ? args[i + 1] : undefined; };
    const need = (list) => out.push(...(list.length ? list : [null]));
    if (name === 'tee') need(plain);
    else if (name === 'sed' && args.some((a) => /^(-[a-zA-Z]*i|--in-place)/.test(a))) need(plain.slice(args.includes('-e') || args.includes('-f') ? 0 : 1).filter((a) => !/^s\W/.test(a)));
    else if (/^(set-content|add-content|out-file|new-item|remove-item)$/.test(name)) need([value('-path', '-filepath', '-literalpath') ?? plain[0]].filter(Boolean));
    else if (/^(copy-item|move-item)$/.test(name)) need([value('-destination') ?? plain[1]].filter(Boolean));
    else if (/^(node|python3?)$/.test(name) && args.some((a, i) => /^-[ce]$/.test(a) && /writeFile|write_text|open\([^)]*['"]w/i.test(args[i + 1] || ''))) out.push(null);
    else if (depth < 3 && /^(bash|sh|zsh|powershell|pwsh|cmd)$/.test(name)) {
      const i = args.findIndex((a) => /^(-[a-z]*c|-command|\/c)$/i.test(a));
      if (i >= 0) out.push(...writeTargets(args.slice(i + 1).join(' '), depth + 1));
    }
  }
  return out;
}

const mode = process.argv[2] === 'levels' ? 'levels' : 'content';
let raw = '';
process.stdin.on('data', (d) => (raw += d));
process.stdin.on('end', () => {
  let input = {};
  try { input = JSON.parse(raw); } catch { process.exit(0); }
  if (!input || input.agent_id) process.exit(0);                                   // workers are never gated
  const tool = input.tool_name || '';
  const ti = input.tool_input || {};
  const log = (o) => { if (process.env.FABRIC_GATE_LOG) try { fs.appendFileSync(process.env.FABRIC_GATE_LOG, JSON.stringify({ mode, tool, ...o }) + '\n'); } catch { /* ignore */ } };

  // which calls count as a source change
  const target = String(ti.file_path || ti.notebook_path || '');
  const cmd = String(ti.command || '');
  const root = process.env.CLAUDE_PROJECT_DIR || input.cwd || '';
  const counts = (t) => t === null || !ignorable(t, root, input.cwd || root);
  let changes = false;
  if (/^(Edit|Write|MultiEdit|NotebookEdit)$/.test(tool)) changes = counts(target);
  else if (/^(Bash|PowerShell)$/.test(tool)) changes = writeTargets(cmd, 0).some(counts);
  if (!changes) process.exit(0);

  const stateFile = path.join(os.tmpdir(), `fabric-gate-${String(input.session_id || 'x').replace(/[^\w-]/g, '')}.json`);
  let st = {};
  try { st = JSON.parse(fs.readFileSync(stateFile, 'utf8')); } catch { /* first call */ }
  const save = () => { try { fs.writeFileSync(stateFile, JSON.stringify(st)); } catch { /* ignore */ } };

  // what the model has said and loaded so far (main session transcript only)
  let levels = null; const loaded = new Set();
  try {
    for (const line of fs.readFileSync(input.transcript_path, 'utf8').split(/\r?\n/)) {
      if (!line) continue;
      let e; try { e = JSON.parse(line); } catch { continue; }
      if (e.type !== 'assistant' || e.isSidechain || !e.message || !Array.isArray(e.message.content)) continue;
      for (const c of e.message.content) {
        if (c.type === 'text' && !levels) { const m = c.text.match(/Levels:?\s+A?(\d)\s*\/\s*C?(\d)\s*\/\s*D?(\d)/); if (m) levels = { assurance: +m[1], coordination: +m[2], discovery: +m[3] }; }
        if (c.type === 'tool_use' && c.name === 'Skill' && c.input) loaded.add(String(c.input.skill || '').replace(/^[^:]+:/, ''));
      }
    }
  } catch {
    if (!st.warned) { st.warned = true; save(); process.stderr.write('engineering-gate: cannot read the session transcript, so nothing is checked (the edit is allowed).\n'); }
    log({ decision: 'allow', why: 'transcript unreadable' }); process.exit(0);
  }

  const coordinatorOnly = new Set(['engineering-workflow', 'question-policy', 'delegate-and-gate', 'worker-contract']);
  const depthLoaded = [...loaded].some((s) => s && !coordinatorOnly.has(s));
  const deny = (rule, reason) => {
    st[rule] = true; save();
    log({ decision: 'deny', rule, levels, loaded: [...loaded] });
    process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: 'PreToolUse', permissionDecision: 'deny', permissionDecisionReason: reason } }) + '\n');
    process.exit(0);
  };

  if (mode === 'levels' && !levels && !st.r1) deny('r1', 'Before changing source, state the one-line levels from the engineering-workflow skill (invoke it if you have not), for example "Levels 0/0/0 (T0): reason" or "Levels A2/C0/D0 (T2): R2, reason. Loading: <skills>". Then repeat this change.');
  if (levels && levels.assurance >= 1 && !depthLoaded && !st.r2) deny('r2', `You stated assurance ${levels.assurance}. Before changing source, load the skill for what is at risk (engineering-workflow section 3b), or restate lower levels with the reason. Then repeat this change. The core of it:\n${card('security')}\n${card('testing')}`);

  if (mode === 'content' && !st.r3) {
    const body = [target, cmd, ti.content, ti.new_string, ti.new_source, JSON.stringify(ti.edits || '')].filter(Boolean).join('\n');
    const need = [];
    if (/tenant|authori[sz]|permission|\brole\b|approv|\bacl\b|password|secret|credential|\btoken\b|isolation|forbidden|unauthori[sz]ed/i.test(body) && !loaded.has('security')) need.push('security');
    if (/refund|payment|\bcharge|amount|balance|ledger|invoice|idempoten|transaction|\bprice\b|currency/i.test(body) && !loaded.has('testing')) need.push('testing');
    if (/ALTER\s+TABLE|DROP\s+(TABLE|COLUMN)|CREATE\s+(TABLE|INDEX)|migration/i.test(body) && !loaded.has('database-change')) need.push('database-change');
    if (/\b(llm|openai|anthropic|embeddings?|vector[ _-]?(store|db|index)|tool[_ ]?calls?|system[_ ]prompt|autonomous agent|chat\.completions|messages\.create|kpi|forecast(ing)?|scorecard|materialized view)\b/i.test(body) && !loaded.has('intelligence-native-engineering')) need.push('intelligence-native-engineering');
    if (need.length) deny('r3', 'This change touches a risk area (access, money, approval or schema). Load ' + need.join(' and ') + ' first, then repeat this change. The core of it:\n' + need.map(card).join('\n'));
  }
  log({ decision: 'allow', levels, loaded: [...loaded] });
  process.exit(0);
});
