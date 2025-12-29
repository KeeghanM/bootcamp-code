const WINDOW_WIDTH = 800;
const WINDOW_HEIGHT = 800;

let stepSize = 10;
let symmetry = 6;
let angleStep = 360 / symmetry;
let strokeSize = 2;

let penX = 0;
let penY = 0;
let hueValue = 0;

function setup() {
  createCanvas(WINDOW_WIDTH, WINDOW_HEIGHT);
  angleMode(DEGREES);
  colorMode(HSB, 360, 100, 100);
  background(0);
}

function draw() {
  translate(width / 2, height / 2);

  // --- RANDOM WALK LOGIC ---
  let oldX = penX;
  let oldY = penY;

  let stepX = random(-stepSize, stepSize);
  let stepY = random(-stepSize, stepSize);

  penX = penX + stepX;
  penY = penY + stepY;

  // --- BOUNDARY CHECKS ---
  if (penX > 350 || penX < -350) {
    penX = oldX;
  }
  if (penY > 350 || penY < -350) {
    penY = oldY;
  }

  // --- COLOR CYCLING ---
  hueValue = (hueValue + 0.5) % 360;
  stroke(hueValue, 80, 100);
  strokeWeight(strokeSize);

  // --- DRAWING ---
  for (let i = 0; i < symmetry; i++) {
    rotate(angleStep);
    line(oldX, oldY, penX, penY);
    push();
    scale(1, -1);
    line(oldX, oldY, penX, penY);
    pop();
  }
}
