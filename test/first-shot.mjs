import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = file => fs.readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const { LEVELS, newShot, step, fly, preview } = new Function(read('sim.js') + read('levels.js') + ';return {LEVELS,newShot,step,fly,preview}')();
const level = LEVELS[0];
const [angle, power] = level.aim;
const shot = newShot(level, angle, power);
let result = null, closest = Infinity;
while (!result) {
  result = step(level, shot);
  closest = Math.min(closest, Math.hypot(shot.x - level.t.x, shot.y - level.t.y) - level.t.r - 4);
}

assert.equal(result, 'lost', 'first launch should curve past New Earth');
assert.ok(closest > 2 && closest < 8, 'first launch should narrowly miss New Earth');
assert.equal(fly(level, angle - 2, power).r, 'win', 'one lower angle tap should win level 1');
const path = preview(level, angle, power);
const expected = newShot(level, angle, power);
for (let i = 0; i < 240; i++) step(level, expected);
assert.deepEqual(path.slice(0, 2), [level.s.x, level.s.y], 'preview starts at the rocket');
assert.ok(Math.abs(path.at(-2) - expected.x) < 1e-9 && Math.abs(path.at(-1) - expected.y) < 1e-9, 'preview follows the shared physics for two seconds');
assert.ok(path.at(-2) < level.t.x - level.t.r, 'preview ends before New Earth');
assert.ok(path.at(-1) > level.s.y - Math.tan(angle * Math.PI / 180) * (path.at(-2) - level.s.x) + 5, 'preview visibly bends');
console.log('PASS: level 1 starts with a curved near miss and a two-second gravity preview');
