let song;
let fft;

let player;

let bullets = [];

let hp = 100;

let gameOver = false;

function preload() {

  soundFormats("mp3");

  song = loadSound("assets/song.mp3");

}

function setup() {

  createCanvas(windowWidth, windowHeight);

  fft = new p5.FFT();

  fft.setInput(song);
  
  player = {
    x: width / 2,
    y: height - 120,
    size: 20
  };

}

function draw() {

  background(0, 30);

  if (!song.isPlaying() && !gameOver) {

    fill(255);

    textAlign(CENTER, CENTER);

    textSize(40);

    text(
      "クリックでスタート",
      width / 2,
      height / 2
    );

    return;
  }

  if (gameOver) {

    fill(255, 0, 0);

    textSize(80);

    textAlign(CENTER, CENTER);

    text(
      "GAME OVER",
      width / 2,
      height / 2
    );

    return;
  }

  //-----------------------------------
  // FFT
  //-----------------------------------

  //-----------------------------------
// FFT
//-----------------------------------

fft.analyze();

let bass = fft.getEnergy("bass");
let mid = fft.getEnergy("mid");
let treble = fft.getEnergy("treble");

  if(frameCount % 60 === 0){
  console.log(
    "bass=", bass,
    "mid=", mid,
    "treble=", treble
  );
}
  //-----------------------------------
  // 背景演出
  //-----------------------------------

  noStroke();

  fill(50, 80, 255, 50);

  circle(
    width / 2,
    height / 2,
    map(
      bass,
      0,
      255,
      100,
      500
    )
  );

  //-----------------------------------
  // 弾生成
  //-----------------------------------

 if(frameCount % 15 === 0){

  // 低音
  if(bass > 180){

    bullets.push({

      x: random(width),
      y: -20,

      size: map(
        bass,
        20,
        255,
        30,
        80
      ),

      speed: map(
        bass,
        20,
        255,
        2,
        5
      ),

      damage: 6,

      color: color(
        255,
        80,
        80
      )

    });

  }

  // 中音
  if(mid > 120){

    bullets.push({

      x: random(width),
      y: -20,

      size: map(
        mid,
        15,
        255,
        15,
        40
      ),

      speed: map(
        mid,
        15,
        255,
        4,
        8
      ),

      damage: 4,

      color: color(
        80,
        255,
        120
      )

    });

  }

  // 高音
  if(treble > 50){

    for(let i=0;i<3;i++){

      bullets.push({

        x: random(width),
        y: -20,

        size: 10,

        speed: map(
          treble,
          10,
          255,
          6,
          12
        ),

        damage: 2,

        color: color(
          255,
          255,
          100
        )

      });

    }

  }

}

  //-----------------------------------
  // プレイヤー
  //-----------------------------------

  player.x = mouseX;

  fill(255);

  noStroke();

  drawHeart(
    player.x,
    player.y,
    player.size
  );

  //-----------------------------------
  // 弾更新
  //-----------------------------------

  for (
    let i = bullets.length - 1;
    i >= 0;
    i--
  ) {

    let b =
    bullets[i];

    b.y += b.speed;

    fill(b.color);

    circle(
      b.x,
      b.y,
      b.size
    );

    //--------------------------------
    // 当たり判定
    //--------------------------------

    let d =
    dist(
      player.x,
      player.y,
      b.x,
      b.y
    );

    if (
      d <
      b.size/2 +
      player.size
    ) {

      hp -=
      b.damage;

      bullets.splice(
        i,
        1
      );

      continue;
    }

    if (
      b.y >
      height + 50
    ) {

      bullets.splice(
        i,
        1
      );

    }

  }

  //-----------------------------------
  // HP表示
  //-----------------------------------

  noStroke();

  fill(255);

  textSize(25);

  textAlign(LEFT);

  text(
    "HP",
    20,
    40
  );

  fill(255,0,0);

  rect(
    70,
    20,
    hp * 3,
    25
  );

  
//-----------------------------------
// 周波数表示
//-----------------------------------

fill(255);
textSize(18);

text("Bass : " + floor(bass), 20, 80);
text("Mid : " + floor(mid), 20, 105);
text("Treble : " + floor(treble), 20, 130);

//-----------------------------------
// GAME OVER
//-----------------------------------

if (hp <= 0) {

  hp = 0;

  gameOver = true;

  song.stop();

}

} // ← draw()終了


function drawHeart(
  x,
  y,
  s
){

  beginShape();

  vertex(
    x,
    y
  );

  bezierVertex(
    x-s,
    y-s,
    x-2*s,
    y+s/2,
    x,
    y+2*s
  );

  bezierVertex(
    x+2*s,
    y+s/2,
    x+s,
    y-s,
    x,
    y
  );

  endShape(CLOSE);

}

function mousePressed(){

  userStartAudio();

  if(
    !song.isPlaying()
    &&
    !gameOver
  ){

    song.play();

  }

}

function windowResized(){

  resizeCanvas(
    windowWidth,
    windowHeight
  );

}
