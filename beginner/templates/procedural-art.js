const WINDOW_WIDTH = 800;
const WINDOW_HEIGHT = 800;

function setup() {
  createCanvas(WINDOW_WIDTH, WINDOW_HEIGHT);
  angleMode(DEGREES);
  colorMode(HSB, 360, 100, 100);
  background(0);
}

function draw() {
  translate(width / 2, height / 2);
}
