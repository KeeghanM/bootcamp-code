const GAME_WIDTH = 800;
const GAME_HEIGHT = 800;
const PLAYER_SIZE = 60;
const OBSTACLE_SIZE = 30;

let score = 0;
let gameState = 0; // 0 = Playing, 1 = Game Over
let fallingObjects = [];

function setup() {
  createCanvas(GAME_WIDTH, GAME_HEIGHT);
  colorMode(HSB, 360, 100, 100);
  textAlign(CENTER, CENTER);
  noCursor();
}

function draw() {
  background(0);

  if (gameState === 1) {
    showGameOver();
    return;
  }

  playGame();
}

function playGame() {
  // --- 1. DRAW PLAYER ---
  let playerX = constrain(mouseX, PLAYER_SIZE / 2, width - PLAYER_SIZE / 2);
  let playerY = height - 50;
  fill(200, 80, 100);
  noStroke();
  rectMode(CENTER);
  rect(playerX, playerY, PLAYER_SIZE, 20);

  // --- 2. MANAGE FALLING OBJECTS ---
  spawnTimer += deltaTime;

  if (spawnTimer >= SPAWN_INTERVAL) {
    fallingObjects.push({
      x: random(OBSTACLE_SIZE, width - OBSTACLE_SIZE),
      y: -50,
      speed: random(2, 6),
      hue: random(360),
    });
    // Reset timer (subtract interval to keep rhythm accurate)
    spawnTimer -= SPAWN_INTERVAL;
  }

  for (let i = fallingObjects.length - 1; i >= 0; i--) {
    let obj = fallingObjects[i];

    obj.y += obj.speed * deltaTime;

    fill(obj.hue, 80, 100);
    ellipse(obj.x, obj.y, OBSTACLE_SIZE);

    let d = dist(obj.x, obj.y, playerX, playerY);

    if (d < PLAYER_SIZE / 2 + OBSTACLE_SIZE / 2) {
      score += 10;
      fallingObjects.splice(i, 1);
    } else if (obj.y > height) {
      fallingObjects.splice(i, 1);
      gameState = 1; // Game Over
    }
  }

  // UI: Score
  fill(255);
  textSize(24);
  text("Score: " + score, width / 2, 30);
}

function showGameOver() {
  fill(0, 100, 100); // Red
  textSize(50);
  text("GAME OVER", width / 2, height / 2 - 20);

  fill(255);
  textSize(20);
  text("Final Score: " + score, width / 2, height / 2 + 30);
  text("Click to Restart", width / 2, height / 2 + 60);
}

function mousePressed() {
  if (gameState === 1) {
    score = 0;
    fallingObjects = [];
    gameState = 0;
  }
}
