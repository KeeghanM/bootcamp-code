/**
 * SIMPLE GAME SKETCH (Instance Mode) with DeltaTime
 * @param {p5} p - The p5 instance object
 */
const gameSketch = (p) => {
  const GAME_WIDTH = 800;
  const GAME_HEIGHT = 800;
  const PLAYER_SIZE = 60;
  const OBSTACLE_SIZE = 30;

  // Timers and Intervals
  let spawnTimer = 0;
  const SPAWN_INTERVAL = 500; // Milliseconds (previously ~30 frames)

  let score = 0;
  let gameState = 0; // 0 = Playing, 1 = Game Over
  let fallingObjects = [];

  /**
   * p5 Setup Function
   */
  p.setup = () => {
    // Note: 'game-div' is the ID assumed for the parent container
    p.createCanvas(
      GAME_WIDTH,
      GAME_HEIGHT,
      document.getElementById("game-div")
    );
    p.colorMode(p.HSB, 360, 100, 100);
    p.textAlign(p.CENTER, p.CENTER);
    p.noCursor();
  };

  /**
   * p5 Draw Loop
   */
  p.draw = () => {
    p.background(0);

    if (gameState === 0) {
      playGame();
    } else {
      showGameOver();
    }
  };

  /**
   * Handles the main gameplay loop:
   * 1. Player movement (Mouse controlled)
   * 2. Object Spawning (Time based)
   * 3. Object movement (DeltaTime scaled)
   * 4. Collision detection
   */
  function playGame() {
    // 1. Player (Direct mouse mapping doesn't need deltaTime)
    let playerX = p.constrain(
      p.mouseX,
      PLAYER_SIZE / 2,
      p.width - PLAYER_SIZE / 2
    );
    let playerY = p.height - 50;

    p.fill(200, 80, 100);
    p.noStroke();
    p.rectMode(p.CENTER);
    p.rect(playerX, playerY, PLAYER_SIZE, 20);

    // 2. Spawn Objects using Time Accumulator
    // Add the time passed since last frame to the timer
    spawnTimer += p.deltaTime;

    if (spawnTimer >= SPAWN_INTERVAL) {
      fallingObjects.push({
        x: p.random(OBSTACLE_SIZE, p.width - OBSTACLE_SIZE),
        y: -50,
        // Speed is now pixels per SECOND.
        // Previously 3-7 px/frame. At 60fps, that is approx 180-420 px/sec.
        speed: p.random(180, 420),
        hue: p.random(360),
      });
      // Reset timer (subtract interval to keep rhythm accurate)
      spawnTimer -= SPAWN_INTERVAL;
    }

    // 3. Manage Objects
    // Calculate time step in seconds (e.g., 0.016 for 60fps)
    let dtSeconds = p.deltaTime / 1000;

    for (let i = fallingObjects.length - 1; i >= 0; i--) {
      let obj = fallingObjects[i];

      // Move object based on speed * time passed
      obj.y += obj.speed * dtSeconds;

      p.fill(obj.hue, 80, 100);
      p.ellipse(obj.x, obj.y, OBSTACLE_SIZE);

      // 4. Collision
      let d = p.dist(obj.x, obj.y, playerX, playerY);

      if (d < PLAYER_SIZE / 2 + OBSTACLE_SIZE / 2) {
        score += 10;
        fallingObjects.splice(i, 1);
      } else if (obj.y > p.height) {
        fallingObjects.splice(i, 1);
        gameState = 1; // Game Over
      }
    }

    // UI: Score
    p.fill(255);
    p.textSize(24);
    p.text("Score: " + score, p.width / 2, 30);
  }

  /**
   * Renders the Game Over screen overlay
   */
  function showGameOver() {
    p.fill(0, 100, 100);
    p.textSize(50);
    p.text("GAME OVER", p.width / 2, p.height / 2 - 20);

    p.fill(255);
    p.textSize(20);
    p.text("Final Score: " + score, p.width / 2, p.height / 2 + 30);
    p.text("Click to Restart", p.width / 2, p.height / 2 + 60);
  }

  /**
   * p5 MousePressed Event Handler
   * Resets the game state if game is over
   */
  p.mousePressed = () => {
    if (gameState === 1) {
      score = 0;
      fallingObjects = [];
      spawnTimer = 0; // Reset spawn timer
      gameState = 0;
    }
  };
};

// Launch the instance
// Ensure you have a div with id="game-div" in your HTML
new p5(gameSketch, "game-div");
