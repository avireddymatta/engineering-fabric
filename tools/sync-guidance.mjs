#!/usr/bin/env node
// core/hooks/guidance.md is the only place where the shared guidance is written. This makes the copy that GitHub Copilot reads,
// core/rules/engineering-fabric.mdc. Usage: node tools/sync-guidance.mjs (tools/check-package.mjs fails while the copy is out of date)
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
export const RULE = 'engineering-fabric.mdc';
// alwaysApply is what Copilot's own program needs; applyTo is what VS Code's older Local chat needs.
const HEAD = '---\ndescription: Engineering Fabric working guidance\nalwaysApply: true\napplyTo: "**"\n---\n\n';
export const lf = (s) => s.replace(/\r\n/g, '\n');
export const ruleFor = (guidance) => HEAD + lf(guidance);
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const core = join(dirname(fileURLToPath(import.meta.url)), '..', 'core');
  mkdirSync(join(core, 'rules'), { recursive: true });
  writeFileSync(join(core, 'rules', RULE), ruleFor(readFileSync(join(core, 'hooks', 'guidance.md'), 'utf8')));
  console.log(`wrote core/rules/${RULE}`);
}
