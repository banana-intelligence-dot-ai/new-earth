import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = file => fs.readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const match = read('levels.js').match(/const LEVELS\s*=\s*(\[[\s\S]*\]);?\s*$/);
assert.ok(match, 'could not find LEVELS array in levels.js');

const sourceLevels = JSON.parse(match[1]);
const data = JSON.parse(read('levels.json'));

assert.equal(data.game, 'new-earth');
assert.equal(data.count, 100);
assert.equal(data.physics, 'sim.js');
assert.equal(data.levels.length, data.count);
data.levels.forEach((level, i) => {
  assert.equal(level.n, i + 1);
  for (const key of ['s', 't', 'b', 'aim']) assert.ok(key in level, `level ${i + 1} missing ${key}`);
});
assert.deepEqual(
  data.levels,
  sourceLevels.map(({ s, t, b, aim }, i) => ({ n: i + 1, s, t, b, aim }))
);

console.log('PASS: levels.json matches all 100 levels in levels.js');
