const test = require('node:test');
const assert = require('node:assert');
const { CONFIG, createPlayer } = require('../src/player.js');

test('starts at the starting position with zero velocity', () => {
  const p = createPlayer();
  assert.deepStrictEqual(p.getPosition(), { x: CONFIG.startX, y: CONFIG.startY });
  assert.strictEqual(p.getVelocity(), 0);
});

test('gravity pulls the player down', () => {
  const p = createPlayer();
  p.update(0.1);
  assert.ok(p.getPosition().y > CONFIG.startY);
  assert.ok(p.getVelocity() > 0);
});

test('boost moves the player up and does not stack', () => {
  const p = createPlayer();
  p.boost();
  p.boost();
  assert.strictEqual(p.getVelocity(), CONFIG.boostVelocity);
  p.update(0.1);
  assert.ok(p.getPosition().y < CONFIG.startY);
});

test('reset restores position and velocity', () => {
  const p = createPlayer();
  p.boost();
  p.update(0.2);
  p.reset();
  assert.deepStrictEqual(p.getPosition(), { x: CONFIG.startX, y: CONFIG.startY });
  assert.strictEqual(p.getVelocity(), 0);
});

test('player stays inside the world', () => {
  const p = createPlayer();
  for (let i = 0; i < 600; i++) p.update(1 / 120);
  assert.strictEqual(p.getPosition().y, CONFIG.worldHeight - CONFIG.height);
  for (let i = 0; i < 600; i++) { p.boost(); p.update(1 / 120); }
  assert.strictEqual(p.getPosition().y, 0);
});

test('hitbox matches position and is a copy', () => {
  const p = createPlayer();
  const box = p.getHitbox();
  assert.deepStrictEqual(box, {
    x: CONFIG.startX, y: CONFIG.startY, width: CONFIG.width, height: CONFIG.height,
  });
  box.y = 0;
  assert.strictEqual(p.getPosition().y, CONFIG.startY);
});
