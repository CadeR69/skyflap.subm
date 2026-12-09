// Player physics. No DOM access here, so it can be tested with Node.
(function (root) {
  const CONFIG = Object.freeze({
    worldWidth: 360,
    worldHeight: 540,
    startX: 80,
    startY: 250,
    width: 34,
    height: 24,
    gravity: 1500,       // px per second squared, pulls down
    boostVelocity: -420, // px per second, negative means up
    maxFallSpeed: 600,   // px per second
  });

  function createPlayer() {
    // x and y are the TOP-LEFT corner of the player.
    let x, y, velocityY;

    function reset() {
      x = CONFIG.startX;
      y = CONFIG.startY;
      velocityY = 0;
    }

    function boost() {
      // Sets (not adds) velocity, so every boost feels the same.
      velocityY = CONFIG.boostVelocity;
    }

    function update(dt) {
      velocityY = Math.min(velocityY + CONFIG.gravity * dt, CONFIG.maxFallSpeed);
      y += velocityY * dt;

      const floor = CONFIG.worldHeight - CONFIG.height;
      if (y < 0) {
        y = 0;
        velocityY = 0;
      } else if (y > floor) {
        y = floor;
        velocityY = 0;
      }
    }

    // Both getters return copies, so callers cannot change the player by accident.
    function getPosition() {
      return { x, y };
    }

    function getHitbox() {
      return { x, y, width: CONFIG.width, height: CONFIG.height };
    }

    function getVelocity() {
      return velocityY;
    }

    reset();
    return { reset, boost, update, getPosition, getHitbox, getVelocity };
  }

  const api = { CONFIG, createPlayer };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.SkyFlapPlayer = api;
})(this);
