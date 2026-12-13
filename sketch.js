let bg1Img;
let bg2Img;
let bg3Img;

let s1Img;
let s2Img;
let s3Img;
let s4Img;
let s5Img;
let s6Img;
let s7Img;
let s8Img;
let s9Img;

let p1Img;
let p2Img;
let p3Img;
let p4Img;
let p5Img;
let p6Img;
let p7Img;

let b1Img;
let b2Img;
let b3Img;
let b4Img;
let b5Img;
let b6Img;
let b7Img;
let b8Img;
let b9Img;

let z1Img;
let z2Img;
let z3Img;
let z4Img;
let z5Img;

let imgIndex = 0;
let button;
let button2;
let canvas;
let outsideImg;

async function setup() {
  canvas = createCanvas(400, 400);
  background(0); 
  
  bg1Img = await loadImage("./assets/bg1.PNG");
  bg2Img = await loadImage("./assets/bg2.PNG");
  bg3Img = await loadImage("./assets/bg3.PNG");
  s1Img = await loadImage("./assets/s1.PNG");
  s2Img = await loadImage("./assets/s2.PNG");
  s3Img = await loadImage("./assets/s3.PNG");
  s4Img = await loadImage("./assets/s4.PNG");
  s5Img = await loadImage("./assets/s5.PNG");
  s6Img = await loadImage("./assets/s6.PNG");
  s7Img = await loadImage("./assets/s7.PNG");
  s8Img = await loadImage("./assets/s8.PNG");
  s9Img = await loadImage("./assets/s9.PNG");
  p1Img = await loadImage("./assets/p1.PNG");
  p2Img = await loadImage("./assets/p2.PNG");
  p3Img = await loadImage("./assets/p3.PNG");
  p4Img = await loadImage("./assets/p4.PNG");
  p5Img = await loadImage("./assets/p5.PNG");
  p6Img = await loadImage("./assets/p6.PNG");
  p7Img = await loadImage("./assets/p7.PNG");
  b1Img = await loadImage("./assets/b1.PNG");
  b2Img = await loadImage("./assets/b2.PNG");
  b3Img = await loadImage("./assets/b3.PNG");
  b4Img = await loadImage("./assets/b4.PNG");
  b5Img = await loadImage("./assets/b5.PNG");
  b6Img = await loadImage("./assets/b6.PNG");
  b7Img = await loadImage("./assets/b7.PNG");
  b8Img = await loadImage("./assets/b8.PNG");
  b9Img = await loadImage("./assets/b9.PNG");
  z1Img = await loadImage("./assets/z1.PNG");
  z2Img = await loadImage("./assets/z2.PNG");
  z3Img = await loadImage("./assets/z3.PNG");
  z4Img = await loadImage("./assets/z4.PNG");
  z5Img = await loadImage("./assets/z5.PNG");
  
  button2 = createButton("Clear Canvas");
  button2.mousePressed(clearCanvas);
  button2.style("display","block");

  outsideImg = createImg("./assets/bg1.PNG", "test image");
  outsideImg.mousePressed(addImage1);

  outsideImg = createImg("./assets/bg2.PNG", "test image");
  outsideImg.mousePressed(addImage2);

  outsideImg = createImg("./assets/bg3.PNG", "test image");
  outsideImg.mousePressed(addImage3);

  outsideImg = createImg("./assets/s1.PNG", "test image");
  outsideImg.mousePressed(addImage4);

  outsideImg = createImg("./assets/s2.PNG", "test image");
  outsideImg.mousePressed(addImage5);

  outsideImg = createImg("./assets/s3.PNG", "test image");
  outsideImg.mousePressed(addImage6);

  outsideImg = createImg("./assets/s4.PNG", "test image");
  outsideImg.mousePressed(addImage7);

  outsideImg = createImg("./assets/s5.PNG", "test image");
  outsideImg.mousePressed(addImage8);

  outsideImg = createImg("./assets/s6.PNG", "test image");
  outsideImg.mousePressed(addImage9);

  outsideImg = createImg("./assets/s7.PNG", "test image");
  outsideImg.mousePressed(addImage10);

  outsideImg = createImg("./assets/s8.PNG", "test image");
  outsideImg.mousePressed(addImage11);

  outsideImg = createImg("./assets/s9.PNG", "test image");
  outsideImg.mousePressed(addImage12);

  outsideImg = createImg("./assets/p1.PNG", "test image");
  outsideImg.mousePressed(addImage13);
  
  outsideImg = createImg("./assets/p2.PNG", "test image");
  outsideImg.mousePressed(addImage14);

  outsideImg = createImg("./assets/p3.PNG", "test image");
  outsideImg.mousePressed(addImage15);

  outsideImg = createImg("./assets/p4.PNG", "test image");
  outsideImg.mousePressed(addImage16);

  outsideImg = createImg("./assets/p5.PNG", "test image");
  outsideImg.mousePressed(addImage17);

  outsideImg = createImg("./assets/p6.PNG", "test image");
  outsideImg.mousePressed(addImage18);
  
  outsideImg = createImg("./assets/p7.PNG", "test image");
  outsideImg.mousePressed(addImage19);

  outsideImg = createImg("./assets/b1.PNG", "test image");
  outsideImg.mousePressed(addImage20);

  outsideImg = createImg("./assets/b2.PNG", "test image");
  outsideImg.mousePressed(addImage21);

  outsideImg = createImg("./assets/b3.PNG", "test image");
  outsideImg.mousePressed(addImage22);

  outsideImg = createImg("./assets/b4.PNG", "test image");
  outsideImg.mousePressed(addImage23);

  outsideImg = createImg("./assets/b5.PNG", "test image");
  outsideImg.mousePressed(addImage24);
  
  outsideImg = createImg("./assets/b6.PNG", "test image");
  outsideImg.mousePressed(addImage25);

  outsideImg = createImg("./assets/b7.PNG", "test image");
  outsideImg.mousePressed(addImage26);

  outsideImg = createImg("./assets/b8.PNG", "test image");
  outsideImg.mousePressed(addImage27);

  outsideImg = createImg("./assets/b9.PNG", "test image");
  outsideImg.mousePressed(addImage28);

  outsideImg = createImg("./assets/z1.PNG", "test image");
  outsideImg.mousePressed(addImage29);

  outsideImg = createImg("./assets/z2.PNG", "test image");
  outsideImg.mousePressed(addImage30);

  outsideImg = createImg("./assets/z3.PNG", "test image");
  outsideImg.mousePressed(addImage31);

  outsideImg = createImg("./assets/z4.PNG", "test image");
  outsideImg.mousePressed(addImage32);

  outsideImg = createImg("./assets/z5.PNG", "test image");
  outsideImg.mousePressed(addImage33);
  
}

function draw() {
  
}

function addImage1() {
  image(bg1Img, 0,0);
}

function addImage2() {
  image(bg2Img, 0,0);
}

function addImage3() {
  image(bg3Img, 0,0);
}

function addImage4() {
  image(s1Img, 0,0);
}

function addImage5() {
  image(s2Img, 0,0);
}

function addImage6() {
  image(s3Img, 0,0);
}

function addImage7() {
  image(s4Img, 0,0);
}

function addImage8() {
  image(s5Img, 0,0);
}

function addImage9() {
  image(s6Img, 0,0);
}

function addImage10() {
  image(s7Img, 0,0);
}

function addImage11() {
  image(s8Img, 0,0);
}

function addImage12() {
  image(s9Img, 0,0);
}

function addImage13() {
  image(p1Img, 0,0);
}

function addImage14() {
  image(p2Img, 0,0);
}

function addImage15() {
  image(p3Img, 0,0);
}

function addImage16() {
  image(p4Img, 0,0);
}

function addImage17() {
  image(p5Img, 0,0);
}

function addImage18() {
  image(p6Img, 0,0);
}

function addImage19() {
  image(p7Img, 0,0);
}

function addImage20() {
  image(b1Img, 0,0);
}

function addImage21() {
  image(b2Img, 0,0);
}

function addImage22() {
  image(b3Img, 0,0);
}

function addImage23() {
  image(b4Img, 0,0);
}

function addImage24() {
  image(b5Img, 0,0);
}

function addImage25() {
  image(b6Img, 0,0);
}

function addImage26() {
  image(b7Img, 0,0);
}

function addImage27() {
  image(b8Img, 0,0);
}

function addImage28() {
  image(b9Img, 0,0);
}

function addImage29() {
  image(z1Img, 0,0);
}

function addImage30() {
  image(z2Img, 0,0);
}

function addImage31() {
  image(z3Img, 0,0);
}

function addImage32() {
  image(z4Img, 0,0);
}

function addImage33() {
  image(z5Img, 0,0);
}

function clearCanvas() {
  background(0);
}