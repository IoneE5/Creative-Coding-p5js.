let cloudX = 0;

function setup() {
  createCanvas(800, 600);
}

function draw() {
   background(135, 206, 235);;

   // sun 
noStroke(); 
fill (254, 215, 80);
ellipse(680, 100, 100, 100);

// tree 1
fill(95, 60, 35);
rect(90,300,25,180);

fill(15,65,40);
triangle(102, 100, 35, 450, 170, 450);

// tree 2
fill(95, 60, 35);
rect(240,300,25,300);

fill(15,65,40);
triangle(252, 100, 185, 450, 320, 450);

// tree 3
fill(95,60,35);
rect(390, 300, 25, 300);

fill(15, 65, 40);
triangle(402, 100, 335, 450, 450, 470, 450); 

// tree 4
fill(95, 60, 35);
rect(690, 300, 25, 180);

fill(15, 65, 40);
triangle(702, 100, 635, 450, 770, 450);

noStroke();

//rock 1
fill(90, 90, 90);
ellipse(100, 570, 280, 190);

fill(120, 120, 120);
ellipse(65, 550, 170, 140);

//rock 2
fill(85, 85, 85);
ellipse(700, 570, 300, 210);

fill(115, 115, 115);
ellipse(660, 550, 190, 150);

// cloud 1 
fill(255, 255, 255);
ellipse(cloudX + 190, 50, 70, 40);

fill(255, 2555, 255);
ellipse(cloudX + 175, 40, 70, 40);

fill(255, 2555, 255);
ellipse(cloudX + 230, 60, 70, 40);

// cloud 2
fill(255, 255, 255);
ellipse(cloudX + 590, 120, 70, 40);

fill(255, 2555, 255);
ellipse(cloudX + 575, 110, 70, 40);

fill(255, 2555, 255);
ellipse(cloudX + 630, 130, 70, 40);

//cloud 3
fill(255, 255, 255);
ellipse(cloudX + 390, 220, 70, 40);

fill(255, 2555, 255);
ellipse(cloudX + 375, 210, 70, 40);

fill(255, 2555, 255);
ellipse(cloudX + 430, 230, 70, 40);

cloudX = cloudX +0.3;

if (cloudX > 800) {
  cloudX= -800;

}

// green grass at the bottom 
fill(65, 145, 65);
rect(0, 550, 800, 50);

// bear that will be animated and move across the screen
fill(100, 65, 40);
rect(mouseX - 75, mouseY + 15, 30, 75);
rect(mouseX + 35, mouseY + 15, 30, 75);

fill(120, 75, 45);
rect(mouseX - 45, mouseY + 15, 30, 75);
rect(mouseX + 75, mouseY + 15, 30, 75);

fill(125, 80, 50);
ellipse(mouseX, mouseY, 200, 110);

fill(125, 80, 50);
ellipse(mouseX + 100, mouseY - 30, 80, 80);

fill(105, 65, 40); 
ellipse(mouseX + 80, mouseY - 75, 25, 25);
ellipse(mouseX + 115, mouseY - 70, 25, 25);

fill(35, 25, 20);
ellipse(mouseX + 135, mouseY - 15, 55, 35);


}