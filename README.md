# New Earth

**A free puzzle game. Pull back, launch one rocket from Earth, and let gravity bend it to a new Earth.** You can't steer after launch. There are 100 levels, and it plays in your browser.

**[Play it](https://www.natepeace.com/games/new-earth/?ct=github)**

[<img src="og.png" alt="New Earth: a rocket's path curving past worlds on its way to a new Earth." width="720">](https://www.natepeace.com/games/new-earth/?ct=github)

It's for anyone who likes short physics puzzles, and for developers who want to see how a small game with no framework is built and tested.

## Run it on your computer

You need Python 3 and Git:

```sh
git clone https://github.com/banana-intelligence-dot-ai/new-earth
cd new-earth
python3 -m http.server
```

Open http://localhost:8000 and drag back from Earth to aim.

## How the levels work

Every level has a world on the straight line from Earth to New Earth, so a straight shot never wins. Suns pull hardest, then planets, then moons. Along the way you meet asteroids (level 16), moving planets (26), a satellite circling a world (36), a probe (56), and a black hole (100). Asteroids, satellites, and the probe don't pull, but hitting one ends the flight.

Each level is generated from its number, and kept only if a solver finds a safe winning shot. Levels get harder as the range of winning angles shrinks, starting at about 5 degrees wide.

## For developers

You need [Node.js](https://nodejs.org) for these.

- **Prove every level can be won:** `npm test` (about 3 minutes). It tries a grid of shots on all 100 levels. It fails if a level has no safe shot, meaning one that still wins half a degree or one power point off. It also fails if a level can be won with gravity switched off.
- **Make the levels:** `npm run levels` writes `levels.js`.
- **Build the site:** run `npm install`, then `npm run build`. It copies the site into `dist/` and checks it with seolint.
- **Physics:** `sim.js`, shared by the page, the level maker, and the tests.
- **Classic mode:** `classic/` (open http://localhost:8000/classic/) is the first version, where you fly the rocket yourself against a robot's time. `npm run robot` updates the robot's times.

## Privacy

Your progress and best tries stay in your browser. The live site uses Vercel's cookieless page counter, plus simple event names such as launch, win, and share, and which link brought you there.

Something unclear or broken? [Open an issue](https://github.com/banana-intelligence-dot-ai/new-earth/issues).

## License

MIT. See [LICENSE](LICENSE). Made by [Banana Intelligence](https://bananaintelligence.ai).
