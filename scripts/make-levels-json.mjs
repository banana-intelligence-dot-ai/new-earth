import fs from 'fs';

const source = fs.readFileSync(new URL('../levels.js', import.meta.url), 'utf8');
const match = source.match(/const LEVELS\s*=\s*(\[[\s\S]*\]);?\s*$/);
if (!match) throw new Error('could not find LEVELS array in levels.js');

const levels = JSON.parse(match[1]);
const data = {
  game: 'new-earth',
  count: levels.length,
  physics: 'sim.js',
  levels: levels.map(({ s, t, b, aim }, i) => ({ n: i + 1, s, t, b, aim }))
};

fs.writeFileSync(new URL('../levels.json', import.meta.url), JSON.stringify(data, null, 2) + '\n');
console.log(`levels.json: ${levels.length} levels`);
