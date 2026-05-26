let circleX, circleY;
let dx = 0;
let dy = 0;

let r;
let gravity;

let dragging = false;

let lastPositions = [];
let maxHistory = 5;

function setup() {
  createCanvas(windowWidth, windowHeight * 0.9);

  r = min(width, height) * 0.05;
  gravity = min(width, height) * 0.002;

  circleX = width / 2;
  circleY = height / 2;
}

function draw() {
  background(220);

  if (!dragging) {
    dy += gravity;

    circleX += dx;
    circleY += dy;

    if (circleY >= height - r) {
      circleY = height - r;
      dy *= -0.7;
    }

    if (circleY <= r) {
      circleY = r;
      dy *= -0.7;
    }

    if (circleX >= width - r) {
      circleX = width - r;
      dx *= -0.7;
    }

    if (circleX <= r) {
      circleX = r;
      dx *= -0.7;
    }
  }
  fill (100, 0, 0);
  noStroke();
  circle(circleX, circleY, r * 2);
}

/* MOUSE CONTROLS */

function mousePressed() {
  dragging = true;
  lastPositions = [];
}

function mouseDragged() {
  if (dragging) {
    circleX = constrain(mouseX, r, width - r);
    circleY = constrain(mouseY, r, height - r);

    lastPositions.push({ x: circleX, y: circleY });

    if (lastPositions.length > maxHistory) {
      lastPositions.shift();
    }
  }
}

function mouseReleased() {
  releaseBall();
}

/* TOUCH CONTROLS */

function touchStarted() {
  dragging = true;
  lastPositions = [];
  return false;
}

function touchMoved() {
  if (dragging && touches.length > 0) {
    let tx = touches[0].x;
    let ty = touches[0].y;

    circleX = constrain(tx, r, width - r);
    circleY = constrain(ty, r, height - r);

    lastPositions.push({ x: circleX, y: circleY });

    if (lastPositions.length > maxHistory) {
      lastPositions.shift();
    }
  }
  return false;
}

function touchEnded() {
  releaseBall();
  return false;
}

/* THROW PHYSICS */

function releaseBall() {
  dragging = false;

  if (lastPositions.length > 1) {
    let first = lastPositions[0];
    let last = lastPositions[lastPositions.length - 1];

    dx = (last.x - first.x) / lastPositions.length;
    dy = (last.y - first.y) / lastPositions.length;
  } else {
    dx = 0;
    dy = 0;
  }

  lastPositions = [];
}

/* RESPONSIVE CANVAS */

function windowResized() {
  resizeCanvas(windowWidth, windowHeight * 0.9);

  r = min(width, height) * 0.05;
  gravity = min(width, height) * 0.002;

  circleX = constrain(circleX, r, width - r);
  circleY = constrain(circleY, r, height - r);
}
