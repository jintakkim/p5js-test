let eyeR = 0;
let eyeG = 0;
let eyeB = 0;

let isSmiling = false; 
let noseYOffset = 0;
const targetNoseYOffset = 15;

function setup() {
  let canvas = createCanvas(600, 400);
  canvas.parent('canvas-container');
}

function draw() {
  background(220);
  //얼굴
  fill(255, 200, 150);
  ellipse(width / 2, height / 2, 150, 180); 

  //눈
  fill(255);
  ellipse(width / 2 - 30, height / 2 - 20, 40, 30); 
  ellipse(width / 2 + 30, height / 2 - 20, 40, 30); 

  fill(eyeR, eyeG, eyeB);  
  ellipse(width / 2 - 30, height / 2 - 20, 12, 18); 
  ellipse(width / 2 + 30, height / 2 - 20, 12, 18);

  //코
  if (isSmiling) {
    if (noseYOffset < targetNoseYOffset) {
      noseYOffset += 0.5;
    }
  }
  
  fill(200, 150, 100);
  triangle(width / 2 - 10, height / 2 + 10 + noseYOffset,
           width / 2 + 10, height / 2 + 10 + noseYOffset,
           width / 2, height / 2 - 5 + noseYOffset);

  //입
  if (isSmiling) {
    noFill(); 
    let sinValue = sin(frameCount * 0.05);
    let originalRange = 2;
    let targetRange = 15;
    let smileHeight = 10 + ((sinValue + 1) / originalRange) * targetRange;
    arc(width / 2, height / 2 + 40 + noseYOffset, 40, smileHeight, 0, PI);
  } else {
    line(width / 2 - 20, height / 2 + 40, width / 2 + 20, height / 2 + 40);
  }

  //머리
  fill(0);
  arc(width / 2, height / 2 - 45, 180, 150, PI, TWO_PI, CHORD);
  
  //안경
  noFill();
  stroke(50); 
  strokeWeight(4); 

  rect(width / 2 - 60, height / 2 - 35, 50, 35);
  rect(width / 2 + 10, height / 2 - 35, 50, 35);

  line(width / 2 - 10, height / 2 - 22, width / 2 + 10, height / 2 - 22);
  line(width / 2 - 60, height / 2 - 22, width / 2 - 100, height / 2 - 22);
  line(width / 2 + 60, height / 2 - 22, width / 2 + 100, height / 2 - 22);
  
  // 귀 
  fill(255, 200, 150);
  ellipse(width / 2 - 90, height / 2, 20, 40);
  ellipse(width / 2 + 90, height / 2, 20, 40);
}

function mousePressed() {
  eyeR = random(255);
  eyeG = random(255);
  eyeB = random(255);
}

function keyPressed() {
  if (isSmiling === false) {
    isSmiling = true;
  }
}