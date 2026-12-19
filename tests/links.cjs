// Run from the repository root with Node.js 20 or later.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const read = file => fs.readFileSync(file, 'utf8');
const files = new Set();
function scan(dir) {
  for (const item of fs.readdirSync(dir, {withFileTypes:true})) {
    if (item.name.startsWith('.') || item.name === 'node_modules') continue;
    const name = path.posix.join(dir, item.name);
    files.add(name);
    if (item.isDirectory()) scan(name);
  }
}
scan('.');
let count = 0;
const errors = [];
for (const file of files) {
  if (!file.endsWith('.md') && file !== 'user-edition/web/index.html' && file !== 'START.html') continue;
  const source = read(file);
  const pattern = file.endsWith('.md') ? /(?:\]\(([^)\n]+)\)|src="([^"]+)")/g : /(?:href|src)="([^"]+)"/g;
  for (const m of source.matchAll(pattern)) {
    const url = m[1] || m[2];
    if (!url || /^[a-z]+:|^\$\{/i.test(url)) continue;
    const [link, anchor] = url.split('#');
    const target = link ? path.posix.join(path.posix.dirname(file), decodeURIComponent(link.split('?')[0])).replace(/\/$/, '') : file;
    count++;
    if (!files.has(target)) { errors.push(file + ' -> ' + url); continue; }
    if (!anchor) continue;
    if (target === 'user-edition/web/index.html' && ['en','ru','ja','zh-hans','zh-cn','zh'].includes(anchor.toLowerCase())) continue;
    const text = read(target);
    const lines = /^L(\d+)(?:-L(\d+))?$/.exec(anchor);
    if (lines) {
      const start = Number(lines[1]), end = Number(lines[2] || lines[1]);
      if (start < 1 || start > end || end > text.trimEnd().split('\n').length) errors.push(file + ' -> ' + url);
      continue;
    }
    const ids = [...text.matchAll(/(?:id|name)="([^"]+)"/g)].map(m => m[1]);
    for (const [,heading] of text.matchAll(/^#+ (.+)$/gm)) {
      ids.push(heading.toLowerCase().replace(/[^\p{L}\p{N}_ -]/gu, '').replace(/ /g, '-'));
    }
    if (!ids.includes(decodeURIComponent(anchor))) errors.push(file + ' -> ' + url);
  }
}
assert.deepEqual(errors, []);
for (const file of ['CITATION.cff','README.md','README.ru.md','README.ja.md','README.zh-Hans.md','ROADMAP.md','ROADMAP.ru.md','user-edition/README.md','user-edition/README.ru.md','user-edition/README.ja.md','user-edition/README.zh-Hans.md','user-edition/web/index.html','START.html']) {
  assert.ok(read(file).includes('0.1.0-pre.15'), file);
}
for (const lang of ['en','ru','ja','zh-Hans']) {
  const example = read('user-edition/' + lang + '/example-report_' + lang + '.md');
  assert.deepEqual([...example.matchAll(/^\| (\d+)\./gm)].map(m => Number(m[1])), [1,2,3,4,5,6]);
}
console.log('OK: ' + count + ' local link occurrences, version labels and example IDs.');
