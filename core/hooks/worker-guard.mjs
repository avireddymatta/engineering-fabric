// PreToolUse hook for Bash and PowerShell. Denies a shell command that launches another Claude process,
// but only when the call comes from a subagent (the input carries agent_id). The lead is never affected.
// Reads the hook input from stdin, prints a deny decision or nothing. No network, no file writes.
if (/^(off|0|false)$/i.test(process.env.FABRIC_WORKER_GUARD || '')) process.exit(0);   // opt-out
let raw = '';
process.stdin.on('data', d => (raw += d));
process.stdin.on('end', () => {
  let input = {};
  try { input = JSON.parse(raw); } catch { process.exit(0); }
  if (!input.agent_id) process.exit(0);                       // the lead: allow
  const cmd = String((input.tool_input && input.tool_input.command) || '');
  const launches = /(^|[\s;&|(`'"=\\/])(claude|claude\.cmd|claude\.exe)(\s|$|"|')/i.test(cmd) || /\bnpx\s+(-y\s+)?(@anthropic-ai\/claude-code|claude)\b/i.test(cmd);
  if (!launches) process.exit(0);
  process.stdout.write(JSON.stringify({
    hookSpecificOutput: {
      hookEventName: 'PreToolUse',
      permissionDecision: 'deny',
      permissionDecisionReason: 'Workers do not start other agents or Claude processes (worker-contract clause W4). Return NEEDS-DECISION to the lead if this is needed.'
    }
  }) + '\n');
});
