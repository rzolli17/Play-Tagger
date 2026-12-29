// Run with: node --test tests/matcher.test.js
// Made-up plays only. This repo is public, so never put the real play sheet here.
const test = require('node:test');
const assert = require('node:assert/strict');
const M = require('../matcher.js');

const SHEET = `# Group (optional)
Lion
Tiger
Falcon
# Formation
Ace
Lion
Lion Wide
Tiger
# Block
Rock
Paper
# Play
Zone Dive
River Sweep
Four Verts | 4 verts | verticals
24 Power
# Tag (optional)
Falcon
Pepper`;
const cats = M.parseSheet(SHEET);
const tags = said => M.match(said, cats).tags;

test('optional headings are read and kept out of the column name', () => {
  assert.deepEqual(cats.map(c => c.name), ['Group', 'Formation', 'Block', 'Play', 'Tag']);
  assert.deepEqual(cats.map(c => c.optional), [true, false, false, false, true]);
});

test('headings without (optional) stay required', () => {
  const c = M.parseSheet('# Formation\nAce\n# Play\nZone Dive');
  assert.equal(M.match('ace zone dive', c).level, 'good');
  assert.equal(M.match('ace', c).level, 'check');
});

test('green when every required part is said', () => {
  assert.equal(M.match('ace rock zone dive', cats).level, 'good');
  assert.equal(M.match('mike just called ace rock zone dive', cats).level, 'good');
});

test('yellow when a required part is missing', () => {
  assert.equal(M.match('ace zone dive', cats).level, 'check');
});

test('yellow when a word matched nothing, even if the rest is complete', () => {
  assert.equal(M.match('ace rock zone dive umbrella', cats).level, 'check');
});

test('red when nothing matches', () => {
  assert.equal(M.match('umbrella', cats).level, 'miss');
  assert.equal(M.match([], cats).level, 'miss');
});

test('a shared word fills the required category', () => {
  assert.deepEqual(tags('lion rock zone dive'), [null, 'Lion', 'Rock', 'Zone Dive', null]);
});

test('a shared word goes to the category that is still empty', () => {
  assert.deepEqual(tags('lion ace rock zone dive'), ['Lion', 'Ace', 'Rock', 'Zone Dive', null]);
  assert.deepEqual(tags('lion lion wide rock zone dive'), ['Lion', 'Lion Wide', 'Rock', 'Zone Dive', null]);
});

test('a shared word said twice, or two shared words, fill both categories in order', () => {
  assert.deepEqual(tags('lion lion rock zone dive'), ['Lion', 'Lion', 'Rock', 'Zone Dive', null]);
  assert.deepEqual(tags('tiger lion rock zone dive'), ['Tiger', 'Lion', 'Rock', 'Zone Dive', null]);
});

test('where a shared word is said decides between two optional categories', () => {
  assert.deepEqual(tags('ace rock zone dive falcon'), [null, 'Ace', 'Rock', 'Zone Dive', 'Falcon']);
  assert.deepEqual(tags('falcon ace rock zone dive'), ['Falcon', 'Ace', 'Rock', 'Zone Dive', null]);
});

test('the fuller guess wins over a shorter exact one', () => {
  const r = M.match(['ace', 'ace rok zone dive'], cats);
  assert.deepEqual(r.tags, [null, 'Ace', 'Rock', 'Zone Dive', null]);
});

test('equal guesses keep the recognizer\'s first pick', () => {
  assert.equal(M.match(['ace rock zone dive', 'ace paper zone dive'], cats).tags[2], 'Rock');
});

test('numbers, aliases and near misses', () => {
  assert.equal(tags('ace rock twenty four power')[3], '24 Power');
  assert.equal(tags('ace rock two four power')[3], '24 Power');
  assert.equal(tags('ace rock verticals')[3], 'Four Verts');
  assert.equal(tags('ase rock zone dives')[3], 'Zone Dive');
});
