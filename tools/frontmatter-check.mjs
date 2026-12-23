// Finds frontmatter values that a strict YAML parser rejects or cuts short although a lenient reader accepts them.
// Returns one message per problem. Used by lint-skills.mjs.
export function frontmatterProblems(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---(\r?\n|$)/);
  if (!m) return ['no frontmatter'];
  const out = []; let block = false;
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z][\w-]*):(?:\s+(.*))?$/);
    if (!kv) { if (!block && line.trim() && !/^\s/.test(line)) out.push(`line is not "key: value": ${line.slice(0, 40)}`); continue; }
    const [, key, raw = ''] = kv, v = raw.trim();
    block = v === '' || /^[>|][+-]?\d?$/.test(v);
    if (block) continue;
    if (v[0] === '"') { if (!/^"(?:[^"\\]|\\.)*"$/.test(v)) out.push(`${key}: broken double quotes`); }
    else if (v[0] === "'") { if (!/^'(?:[^']|'')*'$/.test(v)) out.push(`${key}: broken single quotes`); }
    else if (/^\[.*\]$|^\{.*\}$/.test(v)) continue;
    else if (/:(\s|$)/.test(v)) out.push(`${key}: contains a colon followed by a space; put the value in quotes`);
    else if (/\s#/.test(v)) out.push(`${key}: contains " #", which starts a comment; put the value in quotes`);
    else if (/^[[\]{}&*!|>%@`,#]|^[-?](\s|$)/.test(v)) out.push(`${key}: starts with a reserved character; put the value in quotes`);
  }
  return out;
}
