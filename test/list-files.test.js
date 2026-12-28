import { test, expect, beforeAll, afterAll } from 'bun:test';
import { createRequire } from 'node:module';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import listFiles from '../.workspace/bun/dist/default/esm/index.js';

const DIST = path.resolve(import.meta.dir, '../.workspace/bun/dist');
const ROOT = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'fnet-list-files-test-')));

// glob gives no order, so every comparison is of sorted lists.
const list = (args) => listFiles({ dir: ROOT, ...args }).sort();
const p = (...parts) => path.join(...parts);

beforeAll(() => {
  for (const file of ['a.txt', 'b.md', '.hidden.txt', 'sub/c.txt', 'sub/deep/d.txt', 'real/e.txt']) {
    const full = path.join(ROOT, file);
    fs.mkdirSync(path.dirname(full), { recursive: true });
    fs.writeFileSync(full, `${file}\n`);
  }
});
afterAll(() => fs.rmSync(ROOT, { recursive: true, force: true }));

test('without a pattern: everything directly in the directory, dotfiles and directories too', () => {
  expect(list()).toEqual(['.hidden.txt', 'a.txt', 'b.md', 'real', 'sub']);
});

test('nodir leaves the directories out, dot: false the dotfiles', () => {
  expect(list({ nodir: true })).toEqual(['.hidden.txt', 'a.txt', 'b.md']);
  expect(list({ nodir: true, dot: false })).toEqual(['a.txt', 'b.md']);
});

test('a pattern is one text or a list, relative to the directory', () => {
  expect(list({ pattern: 'sub/**/*.txt' })).toEqual([p('sub', 'c.txt'), p('sub', 'deep', 'd.txt')]);
  expect(list({ pattern: ['*.md', 'real/*'] })).toEqual(['b.md', p('real', 'e.txt')]);
});

test('no match is an empty list, and so is a directory that does not exist', () => {
  expect(list({ pattern: '*.none' })).toEqual([]);
  expect(listFiles({ dir: path.join(ROOT, 'missing') })).toEqual([]);
});

test('ignore is one text or a list', () => {
  const all = { pattern: '**/*.txt', dot: false };
  expect(list({ ...all, ignore: 'sub/**' })).toEqual(['a.txt', p('real', 'e.txt')]);
  expect(list({ ...all, ignore: ['sub/**', 'real/**'] })).toEqual(['a.txt']);
});

test('absolute gives absolute paths', () => {
  expect(list({ pattern: '*.md', absolute: true })).toEqual([path.join(ROOT, 'b.md')]);
});

test('matchBase finds a name at any depth', () => {
  expect(list({ pattern: 'd.txt' })).toEqual([]);
  expect(list({ pattern: 'd.txt', matchBase: true })).toEqual([p('sub', 'deep', 'd.txt')]);
});

test('without dir it lists the current directory', () => {
  const run = Bun.spawnSync([process.execPath, '-e',
    `import f from ${JSON.stringify(path.join(DIST, 'default/esm/index.js'))}; console.log(JSON.stringify(f({ pattern: '*.md' })))`,
  ], { cwd: ROOT });
  expect(JSON.parse(run.stdout.toString())).toEqual(['b.md']);
});

test('a CommonJS program can require it', () => {
  const loaded = createRequire(import.meta.url)(path.join(DIST, 'default/cjs/index.cjs'));
  // The function itself from the first CLI after 1.75.0 on, `{ default }` before it.
  const fn = loaded.default ?? loaded;
  expect(fn({ dir: ROOT, pattern: '*.md' })).toEqual(['b.md']);
});
