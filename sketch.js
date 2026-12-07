
let placeholderImg;
let imgIndex = 0;
let button;
let button2;
let canvas;
let outsideImg;

async function setup() {
  canvas = createCanvas(400, 400);
  background(0); 
  

  placeholderImg = await loadImage("./assets/placeholder.png");
  
  button2 = createButton("Clear Canvas");
  button2.mousePressed(clearCanvas);
  button2.style("display","block");


  outsideImg2 = createImg("./assets/placeholder.png", "test image");
  outsideImg2.mousePressed(addImage2);
}

function draw() {
  
}

function addImage() {
  image(orangeImg, 100,200);
}

function addImage2() {
  image(placeholderImg, 100,100);
}

function clearCanvas() {
  background(0);
}