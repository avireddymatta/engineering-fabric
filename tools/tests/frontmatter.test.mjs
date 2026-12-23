import test from 'node:test'; import assert from 'node:assert/strict'; import { frontmatterProblems as f } from '../frontmatter-check.mjs';
const h = (v) => `---\nname: x\ndescription: ${v}\n---\nbody\n`;
test('headers a strict YAML parser refuses are reported', () => {
  for (const v of ['Use when printed: a page', 'ends with a colon:', 'a # comment', '"open', "'it's'", '@name', '- item']) assert.equal(f(h(v)).length, 1, v);
  assert.equal(f('no header').length, 1);
});
test('valid headers pass', () => {
  for (const v of ['Use when needed (a, b); see a:b and C#', '"printed: a \\"page\\""', "'it''s: fine'", '>-\n  folded: text', '[Read, Grep]']) assert.deepEqual(f(h(v)), [], v);
});
