import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = file => fs.readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const { LEVELS, newShot, step, fly } = new Function(read('sim.js') + read('levels.js') + ';return {LEVELS,newShot,step,fly}')();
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
console.log('PASS: level 1 starts with a curved near miss, one tap from a win');
