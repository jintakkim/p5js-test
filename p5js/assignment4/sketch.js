const canvasX = 600;
const canvasY = 400;
const gridSize = 20;
const dotSize = 20;

let paletteA = []; 
let paletteB = []; 
let currentColors = []; 

const heartData = [
  [0, 0, 1, 2, 1, 0, 0, 1, 2, 1, 0, 0],
  [0, 1, 2, 3, 2, 1, 1, 2, 3, 2, 1, 0],
  [1, 2, 3, 3, 2, 2, 2, 2, 3, 3, 2, 1],
  [1, 2, 3, 2, 2, 2, 2, 2, 2, 2, 2, 1],
  [1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1],
  [0, 1, 2, 2, 2, 2, 2, 2, 2, 2, 1, 0],
  [0, 0, 1, 2, 2, 2, 2, 2, 2, 1, 0, 0],
  [0, 0, 0, 1, 2, 2, 2, 2, 1, 0, 0, 0],
  [0, 0, 0, 0, 1, 2, 2, 1, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0]
];

const heartW = heartData[0].length * dotSize;
const heartH = heartData.length * dotSize;

function setup() {
  createCanvas(canvasX, canvasY);
  colorMode(RGB); 

  // Palette A
  paletteA[1] = color(190, 30, 45);
  paletteA[2] = color(227, 52, 69);
  paletteA[3] = color(255, 125, 137);

  // Palette B
  paletteB[1] = color(30, 45, 190);
  paletteB[2] = color(60, 100, 220);
  paletteB[3] = color(100, 200, 255);

  noStroke();
}

function draw() {
  randomSeed(floor(frameCount / 10)); 
  
  drawDynamicGrid();

  let t = millis() * 0.001;

  let moveX = sin(t) * 150;
  let moveY = cos(t * 1.5) * 100;
  
  let leftTopX = (width / 2) - (heartW / 2) + moveX;
  let leftTopY = (height / 2) - (heartH / 2) + moveY;
  let scaleFactor = 1.0 + (sin(t * 5) * 0.2);

  updateHeartColors();
  push();
  translate(leftTopX + heartW / 2, leftTopY + heartH / 2);
  scale(scaleFactor);
  createHeart(-heartW / 2, -heartH / 2);
  pop(); 
}

function drawDynamicGrid() {
  for (let y = 0; y < height; y += gridSize) {
    for (let x = 0; x < width; x += gridSize) {
      fill(random(200, 250)); 
      square(x, y, gridSize);
    }
  }
}

function updateHeartColors() {
  let amt = (sin(millis() * 0.002) + 1) / 2; 
  currentColors[0] = color(255, 255, 255, 0);
  for (let i = 1; i <= 3; i++) {
    currentColors[i] = lerpColor(paletteA[i], paletteB[i], amt);
  }
}

function createHeart(bx, by) {
  for (let y = 0; y < heartData.length; y++) {
    for (let x = 0; x < heartData[y].length; x++) {
      const value = heartData[y][x];
      if (value === 0) continue;
      
      fill(currentColors[value]);
      square(bx + x * dotSize, by + y * dotSize, dotSize);
    }
  }
}
