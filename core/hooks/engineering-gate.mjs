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
// Set FABRIC_GATE=off to disable it entirely. Set FABRIC_GATE_LOG=<file> to append one decision line per call (no file contents are logged).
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

if (/^(off|0|false)$/i.test(process.env.FABRIC_GATE || '')) process.exit(0);   // opt-out: set FABRIC_GATE=off
const mode = process.argv[2] === 'levels' ? 'levels' : 'content';
let raw = '';
process.stdin.on('data', (d) => (raw += d));
process.stdin.on('end', () => {
  let input = {};
  try { input = JSON.parse(raw); } catch { process.exit(0); }
  if (input.agent_id) process.exit(0);                                   // workers are never gated
  const tool = input.tool_name || '';
  const ti = input.tool_input || {};
  const log = (o) => { if (process.env.CANDIDATE_GATE_LOG) try { fs.appendFileSync(process.env.CANDIDATE_GATE_LOG, JSON.stringify({ mode, tool, ...o }) + '\n'); } catch { /* ignore */ } };

  // which calls count as a source change
  const target = String(ti.file_path || ti.notebook_path || '');
  const cmd = String(ti.command || '');
  let changes = false;
  if (/^(Edit|Write|MultiEdit|NotebookEdit)$/.test(tool)) changes = !/\.(md|mdx|txt|rst|adoc|csv|log)$/i.test(target);
  else if (/^(Bash|PowerShell)$/.test(tool)) changes = /(^|[^<>=!\d])>{1,2}\s*[^&\s|]|\b(tee|sed\s+-i|Set-Content|Add-Content|Out-File|New-Item|Copy-Item|Move-Item|Remove-Item)\b|\b(node|python3?)\s+-[ce]\b[^|]*(writeFile|write_text|open\([^)]*['"]w)/i.test(cmd) && !/\bgit\s+(commit|add|status|log|diff)\b/i.test(cmd);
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
  } catch { log({ decision: 'allow', why: 'transcript unreadable' }); process.exit(0); }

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
