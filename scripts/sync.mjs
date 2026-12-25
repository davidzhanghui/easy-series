import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { readFileSync, writeFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const mode = process.argv[2] ?? '--check';
assert(['--check', '--write'].includes(mode), 'Usage: node scripts/sync.mjs [--check|--write]');
const apps = ['easygame', 'easymail', 'easybar', 'easylark'];
async function api(path) {
  const args = ['api', 'repos/davidzhanghui/' + path, '-H', 'Accept: application/vnd.github.raw+json'];
  return (await promisify(execFile)('gh', args, { timeout: 45000, maxBuffer: 8_000_000 })).stdout;
}
const [catalog, ...tags] = await Promise.all([
  api('easybook/contents/index.html'),
  ...apps.map(async app => {
    const { tag_name } = JSON.parse(await api(app + '/releases/latest'));
    assert.match(tag_name, /^v\d+\.\d+\.\d+$/);
    return tag_name;
  })
]);
const games = (await api('easygame/contents/README_ZH.md?ref=' + tags[0]))
  .match(/收录游戏-(\d+)%20款|游戏数量-(\d+)%20款/)?.slice(1).find(Boolean);
assert(Number(games) > 0, 'Missing game count');
const books = catalog.match(/<strong>(\d+) 本书<\/strong>/)?.[1];
const essays = catalog.match(/共 (\d+) 篇解读/)?.[1];
const cards = [...catalog.matchAll(/<a class="book-card"[^>]*>([\s\S]*?)<\/a>/g)];
assert(cards.length > 0 && cards.length === Number(books), 'Book count mismatch');
const total = cards.reduce((sum, [, card]) => sum + Number(card.match(/class="stars">(\d+) 篇/)?.[1]), 0);
assert(total > 0 && total === Number(essays), 'Essay count mismatch');
console.log(Object.fromEntries(apps.map((app, i) => [app, tags[i]])), { books, essays, games });

const changes = [];
for (const file of ['README.md', 'README_ZH.md', 'docs/index.html']) {
  const url = new URL('../' + file, import.meta.url);
  const original = readFileSync(url, 'utf8');
  const html = file.endsWith('.html');
  let output = original;
  function replace(pattern, value, count) {
    const matches = [...output.matchAll(pattern)];
    assert.equal(matches.length, count, file + ' unexpected match count for ' + pattern);
    output = output.replace(pattern, () => value);
  }
  for (const [i, app] of apps.entries()) {
    // Keep the product and its version in the same card, table row or Markdown row.
    const scope = html
      ? new RegExp('<article [^>]*id="card-' + app + '"[^>]*>[^]*?</article>|<tr>\\s*<td>[^\\n]*icons/' + app + '[.]svg[^]*?</tr>', 'g')
      : new RegExp('^\\| .*github.com/davidzhanghui/' + app + '/releases/latest.*$', 'gm');
    assert.equal([...output.matchAll(scope)].length, html ? 2 : 1, app + ' in ' + file);
    output = output.replace(scope, block => {
      const version = /\bv\d+\.\d+\.\d+\b/g;
      assert.equal([...block.matchAll(version)].length, 1, app + ' version in ' + file);
      return block.replace(version, tags[i]);
    });
  }
  replace(/\b\d+(?= (?:本经典|本 ·|Books\b|books &|classics ·))/g, books, html ? 8 : 1);
  replace(/\b\d+(?= (?:篇|Essays|question-driven))/g, essays, html ? 6 : 1);
  replace(/\b\d+(?= (?:款零依赖经典小游戏|款离线游戏|dependency-free classic|classic arcade|Offline Games))/g, games, html ? 7 : 1);
  if (output !== original) changes.push({ file, url, output });
}
for (const { file, url, output } of changes) {
  console.log(mode, file);
  if (mode === '--write') writeFileSync(url, output);
}
if (!changes.length) console.log('Already up to date.');
else if (mode === '--check') process.exitCode = 1;
