/**
 * PROCEDURAL ART SKETCH (Instance Mode)
 * @param {p5} p - The p5 instance object
 */
const artSketch = (p) => {
  const WINDOW_WIDTH = 800;
  const WINDOW_HEIGHT = 800;

  let speedSlider, stepSizeSlider, symmetrySlider, strokeSizeSlider;
  let path = [];
  let penX = 0,
    penY = 0,
    hueValue = 0;

  p.setup = () => {
    p.createCanvas(WINDOW_WIDTH, WINDOW_HEIGHT, document.getElementById("art"));

    p.angleMode(p.DEGREES);
    p.colorMode(p.HSB, 360, 100, 100);
    path.push({ x: 0, y: 0, h: 0 });

    // 3. ATTACH SLIDERS TO THE SAME DIV
    let container = p.select("#art-div");

    p.createP("Speed").parent(container);
    speedSlider = p.createSlider(1, 60, 60, 1).parent(container);

    p.createP("Wander Step Size").parent(container);
    stepSizeSlider = p.createSlider(5, 100, 20, 1).parent(container);

    p.createP("Symmetry Count").parent(container);
    symmetrySlider = p.createSlider(1, 12, 6, 1).parent(container);

    p.createP("Line Thickness").parent(container);
    strokeSizeSlider = p.createSlider(1, 10, 3, 1).parent(container);
  };

  p.draw = () => {
    if (path.length > 1000) return;

    let currentSpeed = speedSlider.value();
    let stepSize = stepSizeSlider.value();
    let symmetry = symmetrySlider.value();
    let strokeSize = strokeSizeSlider.value();

    p.frameRate(currentSpeed);

    let stepX = p.random(-stepSize, stepSize);
    let stepY = p.random(-stepSize, stepSize);
    let nextX = penX + stepX;
    let nextY = penY + stepY;

    if (nextX > 350 || nextX < -350) nextX = penX;
    if (nextY > 350 || nextY < -350) nextY = penY;

    penX = nextX;
    penY = nextY;
    hueValue = (hueValue + 0.5) % 360;

    path.push({ x: penX, y: penY, h: hueValue });

    p.background(0);
    p.translate(p.width / 2, p.height / 2);
    p.strokeWeight(strokeSize);

    let angleStep = 360 / symmetry;

    for (let i = 1; i < path.length; i++) {
      let prev = path[i - 1];
      let curr = path[i];
      p.stroke(curr.h, 80, 100);
      for (let j = 0; j < symmetry; j++) {
        p.rotate(angleStep);
        p.line(prev.x, prev.y, curr.x, curr.y);
        if (symmetry > 1) {
          p.push();
          p.scale(1, -1);
          p.line(prev.x, prev.y, curr.x, curr.y);
          p.pop();
        }
      }
    }
  };

  p.keyPressed = () => {
    if (p.key === " ") {
      p.background(0);
      path = [];
      penX = 0;
      penY = 0;
      path.push({ x: 0, y: 0, h: hueValue });
    }
  };
};

// Start the instance
new p5(artSketch);
