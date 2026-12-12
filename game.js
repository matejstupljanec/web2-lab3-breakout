// canvas element
const c = document.getElementById("myCanvas");

// kontekst iscrtavanja
const ctx = c.getContext("2d");

// srediste x i y osi canvasa
const center = { x: c.width / 2, y: c.height / 2 };

// broj cigli
const BRICK_ROWS = 5;
const BRICK_COLUMNS = 10;

// konstante cigli
const brickData = {
  width: 90,
  height: 30,
  startX: 20,
  startY: 80,
  distanceX: 30,
  distanceY: 20,
  colors: [
    "153, 51, 0", // smede
    "255, 0, 0", // crveno
    "255, 153, 204", // ruzicasto
    "0, 255, 0", // zeleno
    "255, 255, 153", // zuto
  ],
};

// za pohranu podataka o ciglama koje su iscrtane
let bricks = [];

// vrijednosti palice
const paddle = {
  width: 110,
  height: 20,
  x: center.x - 110 / 2,
  y: c.height - 20 - 25,
};
const PADDLE_SPEED = 12;

// pritisak lijeve ili desne strelice za pomak palice
const keys = {
  left: false,
  right: false,
};

// vrijednosti loptice
const BALL_SPEED = 5;
const BALL_MAX_SPEED = 8;
const ball = {
  width: 20,
  height: 20,
  x: center.x - 20 / 2,
  y: paddle.y - 20,
  dx: Math.random() < 0.5 ? BALL_SPEED : -BALL_SPEED, // slucajan odabir ide li lijevo ili desno
  dy: -BALL_SPEED,
};

// trenutni stadij igre ("start", "ongoing", "gameover", "win")
let gameState = "start";

// za zaustavljanje petlje
let interval = null;

// evidentiranje bodova
let currentScore = 0;
let maxScore = Number(localStorage.getItem("maxScore") || 0);

// nacrtaj pocetni ekran
drawHomeScreen();

document.addEventListener("keydown", (e) => {
  // pokreni igricu
  if (e.code === "Space" && gameState === "start") {
    e.preventDefault(); // sprjecavanje slucajnog skrolanja stranice
    setUpBricks();
    interval = setInterval(updateGame, 20);
    gameState = "ongoing";
  }
  // pritisak lijeve strelice
  if (e.code === "ArrowLeft" && gameState === "ongoing") {
    e.preventDefault();
    keys.left = true;
  }
  // pritisak desne strelice
  if (e.code === "ArrowRight" && gameState === "ongoing") {
    e.preventDefault();
    keys.right = true;
  }
});

document.addEventListener("keyup", (e) => {
  // otpustanje lijeve strelice
  if (e.code === "ArrowLeft" && gameState === "ongoing") keys.left = false;
  // otpustanje desne strelice
  if (e.code === "ArrowRight" && gameState === "ongoing") keys.right = false;
});

// petlja koja iscrtava frame
function updateGame() {
  moveBall();
  movePaddle();
  drawGame();
  if (gameState === "gameover") drawGameOver();
  if (gameState === "win") drawWin();
}

// funkcija koja odreduje polozaj loptice, brzinu i sudare s palicom i ciglama
function moveBall() {
  // lijevi rub
  if (ball.x <= 0) ball.dx = Math.abs(ball.dx);
  // desni rub
  else if (ball.x + ball.width >= c.width) ball.dx = -Math.abs(ball.dx);

  // gornji rub
  if (ball.y <= 0) ball.dy = Math.abs(ball.dy);
  // donji rub
  else if (ball.y >= c.height) gameOver();

  // odbijanje loptice od palice
  if (
    ball.dy > 0 &&
    ball.y + ball.height >= paddle.y &&
    ball.x <= paddle.x + paddle.width &&
    ball.x + ball.width >= paddle.x &&
    ball.y < paddle.y
  )
    ball.dy = -Math.abs(ball.dy);

  // provjera sudara loptice i cigle
  for (const brick of bricks) {
    if (!brick.visible) continue;
    if (
      ball.x < brick.x + brickData.width &&
      ball.x + ball.width > brick.x &&
      ball.y < brick.y + brickData.height &&
      ball.y + ball.height > brick.y
    ) {
      brick.visible = false;
      currentScore++;
      if (currentScore === BRICK_ROWS * BRICK_COLUMNS) win();
      updateMaxScore();
      ball.dy = -ball.dy;
      // ubrzanje loptice ako je udarila u kut cigle
      if (
        ball.x + ball.width / 2 < brick.x ||
        ball.x + ball.width / 2 > brick.x + brickData.width
      ) {
        // da ne postane prebrza loptica
        if (Math.abs(ball.dx) < BALL_MAX_SPEED) ball.dx *= 1.1;
        if (Math.abs(ball.dy) < BALL_MAX_SPEED) ball.dy *= 1.1;
      }
      break;
    }
  }

  // azuriraj polozaj loptice
  ball.x += ball.dx;
  ball.y += ball.dy;
}

// pomicanje palice
function movePaddle() {
  if (keys.left) paddle.x = Math.max(0, paddle.x - PADDLE_SPEED);
  else if (keys.right)
    paddle.x = Math.min(c.width - paddle.width, paddle.x + PADDLE_SPEED);
}

// zaustavljanje igrice - game over
function gameOver() {
  gameState = "gameover";
  clearInterval(interval);
  updateMaxScore();
}

// sve cigle su unistene - pobjeda
function win() {
  gameState = "win";
  clearInterval(interval);
  updateMaxScore();
}

// funkcija za azuriranje max broja bodova
function updateMaxScore() {
  if (currentScore > maxScore) {
    maxScore = currentScore;
    localStorage.setItem("maxScore", maxScore);
  }
}

// spremanje podataka o ciglama
function setUpBricks() {
  bricks = [];
  let y = brickData.startY;

  for (let i = 0; i < BRICK_ROWS; i++) {
    let x = brickData.startX;
    for (let j = 0; j < BRICK_COLUMNS; j++) {
      bricks.push({
        x: x,
        y: y,
        color: `rgb(${brickData.colors[i]})`,
        visible: true,
      });
      x += brickData.width + brickData.distanceX;
    }
    y += brickData.height + brickData.distanceY;
  }
}

// makni sve crteze iz canvasa
function clearCanvas() {
  ctx.clearRect(0, 0, c.width, c.height);
}

// crtanje pocetne stranice s tekstom
function drawHomeScreen() {
  // crtanje imena igrice s zadanim svojstvima
  ctx.fillStyle = "white";
  ctx.font = "bold 36px Helvetica, Verdana";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("BREAKOUT", center.x, center.y);

  // crtanje teksta za start igrice s zadanim svojstvima
  ctx.font = "italic bold 18px Helvetica, Verdana";
  ctx.fillText(
    "Press SPACE to begin",
    center.x,
    center.y + 36 / 2 + 10 + 18 / 2,
  );
}

// nacrtaj sve potrebne elemente
function drawGame() {
  clearCanvas();
  drawBricks();
  drawScore();
  drawPaddle();
  drawBall();
}

// crtanje svih cigli
function drawBricks() {
  ctx.shadowBlur = 10;
  ctx.shadowColor = "gray";
  for (const brick of bricks) {
    if (brick.visible) {
      ctx.fillStyle = brick.color;
      ctx.fillRect(brick.x, brick.y, brickData.width, brickData.height);
    }
  }
}

// crtanje palice
function drawPaddle() {
  ctx.fillStyle = "white";
  ctx.shadowBlur = 10;
  ctx.shadowColor = "gray";
  ctx.fillRect(paddle.x, paddle.y, paddle.width, paddle.height);
}

// crtanje loptice
function drawBall() {
  ctx.fillStyle = "white";
  ctx.shadowBlur = 10;
  ctx.shadowColor = "gray";
  ctx.fillRect(ball.x, ball.y, ball.width, ball.height);
}

// prikaz trenutnih i maksimalnih bodova
function drawScore() {
  ctx.shadowBlur = 0;

  ctx.fillStyle = "white";
  ctx.font = "18px Helvetica, Verdana";
  ctx.textBaseline = "top";

  ctx.textAlign = "left";
  ctx.fillText(`Score: ${currentScore}`, 20, 20);

  ctx.textAlign = "right";
  ctx.fillText(`High score: ${maxScore}`, c.width - 100, 20);
}

// crtanje teksta za pobjedu
function drawWin() {
  ctx.shadowBlur = 0;
  ctx.fillStyle = "yellow";
  ctx.font = "bold 40px Helvetica, Verdana";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("CONGRATULATIONS!", center.x, center.y);
}

// crtanje game over teksta
function drawGameOver() {
  ctx.shadowBlur = 0;
  ctx.fillStyle = "yellow";
  ctx.font = "bold 40px Helvetica, Verdana";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("GAME OVER", center.x, center.y);
}
