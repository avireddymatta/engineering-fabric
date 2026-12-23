// The rule for retiring a required column: the guidance once said "stop writing, then drop", which breaks every insert.
// The cases run on SQLite in memory; the rule itself (NOT NULL without a default refuses an omitted column) is standard SQL.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { at } from './helpers.mjs';

const read = (f) => fs.readFileSync(at('core', 'skills', 'database-change', f), 'utf8');
const inOrder = (text, ...parts) => { let from = 0; for (const p of parts) { const m = text.slice(from).match(p); assert.ok(m, `${p} is missing or too early in: ${text}`); from += m.index + m[0].length; } };

test('the text makes a required column nullable before the code stops writing it, and drops it last', () => {
  const guide = read('references/expand-contract.md');
  inOrder(guide.match(/^- \*\*Remove a column:\*\*.*$/m)[0], /stop reading/, /NOT NULL/, /make it nullable or give it a default, deploy/, /stop writing/, /drop/);
  inOrder(guide.match(/^\| 6 Stop old writes.*$/m)[0], /first, in its own deploy/, /remove from `a`/, /NOT NULL/, /then:/, /writes only `b`/);
  inOrder(read('SKILL.md').match(/^- Retiring a required column:.*$/m)[0], /nullable/, /before the code stops writing/, /Drop it last/);
});

const sqlite = await import('node:sqlite').catch(() => null);
test('the old order fails and the corrected order works', { skip: !sqlite && 'this Node has no node:sqlite' }, () => {
  const open = (rule) => { const db = new sqlite.DatabaseSync(':memory:'); db.exec(`CREATE TABLE t (id INTEGER PRIMARY KEY, a TEXT ${rule}, b TEXT); INSERT INTO t (a, b) VALUES ('x', 'x')`); return db; };
  const newCode = "INSERT INTO t (b) VALUES ('y')", oldCode = "INSERT INTO t (a, b) VALUES ('z', 'z')";
  assert.throws(() => open('NOT NULL').exec(newCode), /NOT NULL constraint failed: t\.a/);
  for (const rule of ['', "NOT NULL DEFAULT ''"]) {
    const db = open(rule);
    db.exec(oldCode); db.exec(newCode); // both versions of the code run during the deploy
    db.exec('ALTER TABLE t DROP COLUMN a');
    db.exec(newCode);
    assert.equal(db.prepare('SELECT count(*) AS n FROM t').get().n, 4);
  }
});
