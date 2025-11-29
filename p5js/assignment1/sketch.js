const canvasX = 600;
const canvasY = 400;
const gridSize = 20;
const dotSize = 20;

let palette = []; 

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

  palette[0] = color(255, 255, 255, 0); 
  palette[1] = color(190, 30, 45);    
  palette[2] = color(227, 52, 69);    
  palette[3] = color(255, 125, 137);    

  noStroke();
  noLoop();
}

function draw() {
  drawStaticGrid();

  let leftTopX = (width / 2) - (heartW / 2);
  let leftTopY = (height / 2) - (heartH / 2);

  createHeart(leftTopX, leftTopY);
}

function drawStaticGrid() {
  for (let y = 0; y < height; y += gridSize) {
    for (let x = 0; x < width; x += gridSize) {
      if ((x / gridSize + y / gridSize) % 2 === 0) {
        fill(230);
      } else {
        fill(240);
      }
      square(x, y, gridSize);
    }
  }
}

function createHeart(bx, by) {
  for (let y = 0; y < heartData.length; y++) {
    for (let x = 0; x < heartData[y].length; x++) {
      const value = heartData[y][x];
      if (value === 0) continue;
      
      fill(palette[value]);
      square(bx + x * dotSize, by + y * dotSize, dotSize);
    }
  }
}
