#!/usr/bin/env node
// Installs this plugin in the real programs of Claude Code and GitHub Copilot and checks what they send to the model.
// The "model" is a small server on this computer, so nothing is signed in, sent out or paid. Home folder, profile and project are
// temporary: personal settings and other repositories play no part, and yours are not changed.
//   node tools/check-agents.mjs [claude] [copilot] [--plugin <repository folder>] [--copilot-sdk <folder>] [--from <owner/repository>]
// --from installs from GitHub instead of from the folder, as a user does, and compares with the folder. Use it after publishing.
// Not part of validate-release, because CI has neither program. Exit 0: all passed. 1: something failed. 2: a program was not found.
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn, execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

process.removeAllListeners('warning'); // Node's remarks about the other programs' files
const argv = process.argv.slice(2), opt = (n) => (argv.includes(n) ? argv[argv.indexOf(n) + 1] : null);
const only = argv.filter((a) => a === 'claude' || a === 'copilot'), wants = (t) => !only.length || only.includes(t);
const source = path.resolve(opt('--plugin') || path.join(path.dirname(fileURLToPath(import.meta.url)), '..'));
const from = opt('--from');
const lf = (s) => s.replace(/\r\n/g, '\n'), body = (s) => lf(s).replace(/^---\n[^]*?\n---\n/, '').trim();
const work = fs.mkdtempSync(path.join(os.tmpdir(), 'fabric-agents-')), repo = path.join(work, 'fabric');
for (const f of ['.claude-plugin', 'core']) fs.cpSync(path.join(source, f), path.join(repo, f), { recursive: true });
const read = (...p) => lf(fs.readFileSync(path.join(repo, ...p), 'utf8'));
const ID = 'engineering-fabric@engineering-fabric', version = JSON.parse(read('core', '.claude-plugin', 'plugin.json')).version;
const guidance = read('core', 'hooks', 'guidance.md').trim(), reviewer = body(read('core', 'agents', 'qa-reviewer.md'));
const skills = fs.readdirSync(path.join(repo, 'core', 'skills')).map((name) => {
  const text = read('core', 'skills', name, 'SKILL.md');
  return { name, typed: /^disable-model-invocation:\s*true/m.test(text), description: text.match(/^description:\s*(.*)$/m)[1].replace(/^(["'])(.*)\1$/, '$2'), text: body(text) };
});
const chosen = skills.filter((s) => !s.typed), typed = skills.filter((s) => s.typed);
let failed = 0, missing = 0;
const check = (ok, what) => { if (!ok) failed++; console.log(`  ${ok ? 'PASS' : 'FAIL'}  ${what}`); };
// every string a request holds, joined, so that JSON escapes do not matter
const strings = (v) => (typeof v === 'string' ? [v] : v && typeof v === 'object' ? Object.values(v).flatMap(strings) : []);
const textOf = (req) => lf(strings(req).join('\n')), copies = (req, t) => textOf(req).split(t).length - 1;
const environment = (home, extra) => {
  const env = { ...process.env, HOME: home, USERPROFILE: home, APPDATA: path.join(home, 'AppData', 'Roaming'), LOCALAPPDATA: path.join(home, 'AppData', 'Local') };
  for (const k of Object.keys(env)) if (/TOKEN|API_KEY|SECRET|^(CLAUDE|ANTHROPIC|COPILOT|XDG)/i.test(k)) delete env[k];
  return Object.assign(env, extra);
};
// a Git repository, because Copilot otherwise also reads the skill folders of every parent folder, your home folder included
const project = (name) => { const d = path.join(work, name); fs.mkdirSync(d, { recursive: true }); execFileSync('git', ['init', '-q', d]); fs.writeFileSync(path.join(d, 'index.js'), '// empty project\n'); return d; };
// answers: a list of tool calls, used up one per request; afterwards the model says "ok"
async function fakeModel(reply) {
  const seen = [], answers = [];
  const server = http.createServer((q, r) => { let b = ''; q.on('data', (d) => (b += d)); q.on('end', () => { let j = {}; try { j = JSON.parse(b); } catch {} reply(q, r, j, seen, answers); }); });
  await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
  return { seen, answers, url: `http://127.0.0.1:${server.address().port}`, close: () => { server.closeAllConnections?.(); server.close(); } };
}
const sse = (r, events) => { r.writeHead(200, { 'content-type': 'text/event-stream' }); for (const [name, data] of events) r.write(`${name ? `event: ${name}\n` : ''}data: ${typeof data === 'string' ? data : JSON.stringify(data)}\n\n`); r.end(); };
const json = (r, data) => { r.writeHead(200, { 'content-type': 'application/json' }); r.end(JSON.stringify(data)); };

function common(first, tool) {
  check(copies(first, guidance) === 1, `guidance arrives complete and exactly once (${copies(first, guidance)})`);
  const lost = chosen.filter((s) => !textOf(first).includes(s.description));
  check(!lost.length, `the model sees ${chosen.length - lost.length} of ${chosen.length} skills with their full description${lost.length ? ': missing ' + lost.map((s) => s.name) : ''}`);
  check(typed.every((s) => !textOf(first).includes(s.description)), `${typed.map((s) => s.name)} is not offered to the model`);
  check(textOf(first).includes('engineering-fabric:qa-reviewer'), `qa-reviewer is offered to the model through ${tool}`);
}

async function copilot() {
  const places = [process.env.LOCALAPPDATA && path.join(process.env.LOCALAPPDATA, 'Programs', 'Microsoft VS Code'), 'C:/Program Files/Microsoft VS Code', '/usr/share/code', '/Applications/Visual Studio Code.app/Contents'].filter((d) => d && fs.existsSync(d));
  const inside = (d) => [d, ...fs.readdirSync(d).map((x) => path.join(d, x))].flatMap((x) => ['resources/app', 'Resources/app'].map((a) => path.join(x, a, 'node_modules.asar.unpacked', '@microsoft')));
  const found = opt('--copilot-sdk') || places.flatMap(inside).filter((d) => fs.existsSync(d)).flatMap((d) => fs.readdirSync(d).filter((n) => n.startsWith('copilot-sdk-')).map((n) => path.join(d, n)))[0];
  const builds = found && path.join(found, 'prebuilds'), exe = builds && fs.readdirSync(builds).flatMap((d) => ['copilot-runtime.exe', 'copilot-runtime'].map((n) => path.join(builds, d, n))).find((f) => fs.existsSync(f));
  if (!exe) { missing++; return console.log("GitHub Copilot: program not found, nothing checked. VS Code 1.151 or later brings it; or use --copilot-sdk <folder>"); }
  const model = await fakeModel((q, r, j, seen, answers) => {
    if (q.method === 'POST') seen.push(j);
    const call = answers.shift(), message = call ? { role: 'assistant', content: null, tool_calls: [{ index: 0, id: 'c' + seen.length, type: 'function', function: { name: call.name, arguments: JSON.stringify(call.input) } }] } : { role: 'assistant', content: 'ok' };
    const base = { id: 'x' + seen.length, created: 1, model: 'fake' }, finish_reason = call ? 'tool_calls' : 'stop';
    if (j.stream) sse(r, [['', { ...base, object: 'chat.completion.chunk', choices: [{ index: 0, delta: message, finish_reason: null }] }], ['', { ...base, object: 'chat.completion.chunk', choices: [{ index: 0, delta: {}, finish_reason }] }], ['', '[DONE]']]);
    else json(r, { ...base, object: 'chat.completion', choices: [{ index: 0, message, finish_reason }], usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 } });
  });
  const home = path.join(work, 'copilot-home'), profile = path.join(home, '.copilot'); fs.mkdirSync(profile, { recursive: true });
  const sdk = await import(pathToFileURL(path.join(found, 'copilot-sdk', 'index.js')).href);
  const client = new sdk.CopilotClient({ mode: 'coding-agent', github: { useLoggedInUser: false }, runtime: sdk.RuntimeConnection.forSpawnedStdio({ path: exe, env: environment(home, { COPILOT_HOME: profile, ...(from ? {} : { COPILOT_OFFLINE: 'true' }) }) }) });
  await client.start();
  try {
    console.log(`GitHub Copilot, its own program ${(await client.getStatus()).version}`);
    const options = (dir) => ({ model: 'local/fake', inference: { providers: [{ name: 'local', type: 'openai', wireApi: 'completions', baseUrl: model.url + '/v1', apiKey: 'none' }], models: [{ id: 'fake', provider: 'local', maxPromptTokens: 100000, maxOutputTokens: 4000 }] }, workingDirectory: dir, enableConfigDiscovery: true, skills: { enabled: true }, hooks: { enableHostHooks: true }, onPermissionRequest: () => ({ kind: 'approve-once' }) });
    const plugins = client.rpc.plugins, dir = project('copilot-project');
    await plugins.marketplaces.add({ source: from || repo });
    const installed = await plugins.install({ source: ID });
    check(installed.plugin?.version === version && installed.skillsInstalled === skills.length, `installed: version ${installed.plugin?.version}, ${installed.skillsInstalled} skills`);
    const session = await client.createSession(options(dir)), say = async (s, prompt) => { const from = model.seen.length; await s.sendAndWait({ prompt }, 30000); return model.seen.slice(from); };
    const list = (await session.rpc.skills.list()).skills.map((s) => s.name);
    check(skills.every((s) => list.includes(s.name)), `all ${skills.length} skills are found`);
    const [first] = await say(session, 'one'); common(first, 'the task tool');
    const used = []; session.on?.((e) => { if (e.type === 'skill.invoked') used.push(e.data); });
    model.answers.push({ name: 'skill', input: { skill: 'security' } });
    const loaded = (await say(session, 'two')).at(-1), security = skills.find((s) => s.name === 'security');
    check(textOf(loaded).includes(security.text), 'a skill that the model calls is delivered in full');
    check(used.some((u) => u.name === 'security' && u.pluginName === 'engineering-fabric'), 'Copilot reports that skill use, with our plugin as its source');
    check(copies(loaded, guidance) === 1, 'guidance is still there once in the second message');
    model.answers.push({ name: 'task', input: { description: 'Test it', prompt: 'Test the change', agent_type: 'engineering-fabric:qa-reviewer', name: 'qa', mode: 'sync' } });
    const review = (await say(session, 'three')).find((r) => textOf(r).includes(reviewer));
    check(review && !copies(review, guidance), 'the reviewer starts with its own instructions, without the guidance');
    const id = session.sessionId; await session.disconnect?.();
    check(copies((await say(await client.resumeSession(id, options(dir)), 'four')).at(-1), guidance) === 1, 'guidance is there once after a session is resumed');
    const own = project('copilot-own'), file = path.join(own, '.claude', 'skills', 'security', 'SKILL.md');
    fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, '---\nname: security\ndescription: Use when the project says so.\n---\nProject rule.\n');
    const [mine] = await say(await client.createSession(options(own)), 'five');
    check(textOf(mine).includes('Use when the project says so.') && !textOf(mine).includes(security.description), "a project's own skill of the same name replaces ours");
    await plugins.disable({ names: [ID] });
    const [off] = await say(await client.createSession(options(dir)), 'six');
    check(!copies(off, guidance) && !textOf(off).includes(security.description), 'switched off: no guidance and no skills');
    await plugins.uninstall({ name: ID }); await plugins.marketplaces.remove({ name: 'engineering-fabric' });
    check(!JSON.stringify(await plugins.list({})).includes('engineering-fabric'), 'uninstalled: no longer listed');
  } finally { await client.stop().catch(() => {}); model.close(); }
}

async function claude() {
  const home = path.join(work, 'claude-home'), profile = path.join(home, '.claude'), dir = project('claude-project'); fs.mkdirSync(profile, { recursive: true });
  const model = await fakeModel((q, r, j, seen, answers) => {
    if (/count_tokens/.test(q.url)) return json(r, { input_tokens: 1 });
    if (q.method !== 'POST' || !/\/messages/.test(q.url)) return json(r, {});
    const main = (j.tools || []).length > 0; if (main) seen.push(j);
    const call = main && answers.shift(), block = call ? { type: 'tool_use', id: 'toolu_' + seen.length, name: call.name, input: {} } : { type: 'text', text: '' }, stop_reason = call ? 'tool_use' : 'end_turn';
    const message = { id: 'msg_' + seen.length, type: 'message', role: 'assistant', model: j.model, content: [], stop_reason: null, stop_sequence: null, usage: { input_tokens: 1, output_tokens: 1 } };
    if (!j.stream) return json(r, { ...message, content: [call ? { ...block, input: call.input } : { type: 'text', text: 'ok' }], stop_reason });
    sse(r, [['message_start', { type: 'message_start', message }], ['content_block_start', { type: 'content_block_start', index: 0, content_block: block }],
      ['content_block_delta', { type: 'content_block_delta', index: 0, delta: call ? { type: 'input_json_delta', partial_json: JSON.stringify(call.input) } : { type: 'text_delta', text: 'ok' } }],
      ['content_block_stop', { type: 'content_block_stop', index: 0 }], ['message_delta', { type: 'message_delta', delta: { stop_reason, stop_sequence: null }, usage: { output_tokens: 1 } }], ['message_stop', { type: 'message_stop' }]]);
  });
  const env = environment(home, { CLAUDE_CONFIG_DIR: profile, ANTHROPIC_BASE_URL: model.url, ANTHROPIC_API_KEY: 'none', CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC: '1', DISABLE_AUTOUPDATER: '1' });
  const run = (...args) => new Promise((done) => { // the arguments are fixed words and temporary paths, so a shell (needed for claude.cmd on Windows) is safe
    const c = spawn('claude', args.map((a) => (process.platform === 'win32' && /\s/.test(a) ? `"${a}"` : a)), { cwd: dir, env, shell: process.platform === 'win32', timeout: 90000 }); let out = '';
    c.stdout.on('data', (d) => (out += d)); c.stderr.on('data', (d) => (out += d)); c.on('error', () => done({ status: null, out })); c.on('close', (status) => done({ status, out })); c.stdin.end();
  });
  try {
    const v = await run('--version');
    if (v.status !== 0) { missing++; return console.log('Claude Code: command "claude" not found, nothing checked'); }
    console.log(`Claude Code ${v.out.trim()}`);
    const say = async (...args) => { const from = model.seen.length, r = await run('-p', ...args); if (r.status !== 0) console.log('  ' + r.out.slice(0, 400)); return model.seen.slice(from); };
    await run('plugin', 'marketplace', 'add', from || repo); const add = await run('plugin', 'install', ID), list = await run('plugin', 'list');
    check(add.status === 0 && list.out.includes(version), `installed: version ${version}`);
    const [first] = await say('one'); check(!!first, 'a session starts'); if (!first) return;
    common(first, 'the agent tool');
    model.answers.push({ name: 'Skill', input: { skill: 'engineering-fabric:security' } });
    const loaded = (await say('two')).at(-1);
    check(textOf(loaded).includes(skills.find((s) => s.name === 'security').text), 'a skill that the model calls is delivered in full');
    check(copies(loaded, guidance) === 1, 'loading a skill does not repeat the guidance');
    const agent = first.tools.find((t) => t.input_schema?.properties?.subagent_type)?.name; // named Task or Agent, depending on the version
    model.answers.push({ name: agent, input: { description: 'Test it', prompt: 'Test the change', subagent_type: 'engineering-fabric:qa-reviewer' } });
    const review = (await say('three')).find((r) => textOf(r).includes(reviewer));
    check(review && !copies(review, guidance), 'the reviewer starts with its own instructions, without the guidance');
    check(copies((await say('--continue', 'four')).at(-1), guidance) === 1, 'guidance is there once after a session is continued');
    await run('plugin', 'uninstall', ID); await run('plugin', 'marketplace', 'remove', 'engineering-fabric');
    const [off] = await say('five');
    check(off && !textOf(off).includes('Engineering Fabric') && !textOf(off).includes(chosen[0].description), 'uninstalled: no guidance and no skills');
  } finally { model.close(); }
}

for (const [name, f] of [['claude', claude], ['copilot', copilot]]) if (wants(name)) try { await f(); } catch (e) { failed++; console.log('  FAIL  stopped: ' + String(e.stack || e).slice(0, 600)); }
try { fs.rmSync(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 }); } catch { console.log(`could not remove the temporary folder ${work}`); }
console.log(failed ? `${failed} checks failed` : missing ? 'not everything could be checked' : 'all checks passed');
process.exit(failed ? 1 : missing ? 2 : 0);
