function setup() {
  createCanvas(600, 400);
  noLoop(); 
}

function draw() {
  background(220);

  fill(255, 200, 150);
  ellipse(width / 2, height / 2, 150, 180); 

  fill(255);
  ellipse(width / 2 - 30, height / 2 - 20, 40, 30); 
  ellipse(width / 2 + 30, height / 2 - 20, 40, 30); 

  fill(0);  
  ellipse(width / 2 - 30, height / 2 - 20, 12, 18); 
  ellipse(width / 2 + 30, height / 2 - 20, 12, 18);

  fill(200, 150, 100);
  triangle(width / 2 - 10, height / 2 + 10,
           width / 2 + 10, height / 2 + 10,
           width / 2, height / 2 - 5);

  stroke(0);
  strokeWeight(2);
  line(width / 2 - 20, height / 2 + 40, width / 2 + 20, height / 2 + 40);

  fill(0);
  noStroke();
  arc(width / 2, height / 2 - 45, 180, 150, PI, TWO_PI, CHORD);
  
  noFill();
  stroke(50); 
  strokeWeight(4); 

  rect(width / 2 - 60, height / 2 - 35, 50, 35);
  rect(width / 2 + 10, height / 2 - 35, 50, 35);

  line(width / 2 - 10, height / 2 - 22, width / 2 + 10, height / 2 - 22);
  line(width / 2 - 60, height / 2 - 22, width / 2 - 100, height / 2 - 22);
  line(width / 2 + 60, height / 2 - 22, width / 2 + 100, height / 2 - 22);
  
  fill(255, 200, 150);
  noStroke();
  ellipse(width / 2 - 90, height / 2, 20, 40);
  ellipse(width / 2 + 90, height / 2, 20, 40);
}
