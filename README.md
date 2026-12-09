# SkyFlap

An original one-tap flying game built with plain JavaScript and Canvas. No dependencies and no build step.

## Run

Open `index.html` in a modern browser.

Or serve it locally (requires Python 3), then visit http://localhost:8000:

```bash
python -m http.server 8000
```

## Controls

| Action | Input |
| --- | --- |
| Boost | Tap or click the game area, or press Space |
| Reset | Reset button or R key |

Each press gives one boost. Holding Space does not repeat it.

## Test

### Automated (Node.js 18 or newer)

```bash
npm test
```

### Manual

1. Open `index.html`. The glider falls and stops at the bottom.
2. Click the game area once. The glider boosts up once, then falls.
3. Press Space once, then hold it. Each new press gives exactly one boost.
4. On a phone or in device emulation, tap once. It gives one boost.
5. Press Reset (or R). The glider returns to its start and begins falling from zero velocity.
6. Add `?debug` to the URL to see the hitbox.

## Reading the player's position and hitbox

In the browser, use the global `window.SkyFlap` object:

```js
SkyFlap.getPosition(); // { x, y }
SkyFlap.getHitbox();   // { x, y, width, height }
SkyFlap.getVelocity(); // number, px per second (negative = up)
SkyFlap.reset();       // back to the starting state
```

- Coordinates are canvas pixels in a 360 x 540 world. The origin is the top-left corner and `y` increases downward.
- `x` and `y` are the top-left corner of the player, not its center.
- The hitbox is an axis-aligned rectangle.
- Returned objects are copies. Changing them does not move the player. Call the getter again each frame.

Example collision check against a rectangular obstacle:

```js
function hits(a, b) {
  return a.x < b.x + b.width && a.x + a.width > b.x &&
         a.y < b.y + b.height && a.y + a.height > b.y;
}

hits(SkyFlap.getHitbox(), { x: 200, y: 0, width: 50, height: 180 });
```

## Project structure

```
index.html            page and canvas
style.css             layout
src/player.js         physics, position, hitbox, settings (CONFIG)
src/game.js           input, game loop, drawing, window.SkyFlap
test/player.test.js   automated tests
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Pull requests are reviewed and merged by [@JulianaDeviHapsari](https://github.com/JulianaDeviHapsari).
