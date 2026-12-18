import assert from 'node:assert/strict';
import fs from 'node:fs';

const page = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const speed = Number(page.match(/const SPEED = ([\d.]+)/)?.[1]);

assert.equal(speed, 2.4, 'animated flights should play at twice the previous 1.2x speed');
console.log('PASS: animated flights play at 2.4x speed');
