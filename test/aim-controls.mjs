import assert from 'node:assert/strict';
import fs from 'node:fs';

const page = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const angleButtons = [...page.matchAll(/<button type="button" data-da="([^"]+)" aria-label="([^"]+)">/g)];

assert.deepEqual(
  angleButtons.map(([, step]) => Number(step)),
  [-2, 2],
  'angle buttons should move two degrees per tap'
);
assert.ok(
  angleButtons.every(([, , label]) => label.includes('two degrees')),
  'angle button labels should announce the two degree step'
);

console.log('PASS: angle buttons move two degrees per tap');
