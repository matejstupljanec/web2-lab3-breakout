// canvas element
const c = document.getElementById("myCanvas");

// kontekst iscrtavanja
const ctx = c.getContext("2d");

// srediste x i y osi canvasa
const centerX = c.width / 2;
const centerY = c.height / 2;

// broj cigli
const BRICK_ROWS = 5;
const BRICK_COLUMNS = 10;

// cigle konstante
const BRICK_START_X = 20;
const BRICK_START_Y = 80;
const BRICK_DISTANCE_X = 30;
const BRICK_DISTANCE_Y = 20;
const BRICK_WIDTH = 90;
const BRICK_HEIGHT = 30;
const BRICK_COLORS = [
  "153, 51, 0", // smede
  "255, 0, 0", // crveno
  "255, 153, 204", // ruzicasto
  "0, 255, 0", // zeleno
  "255, 255, 153", // zuto
];

// palica konstante
const PADDLE_WIDTH = 110;
const PADDLE_HEIGHT = 20;

// loptica konstante
const BALL_SIZE = 20;
const BALL_SPEED = 0;

// trenutni stadij igre ("start", "ongoing")
let gameState = "start";

// evidentiranje bodova
let currentScore = 0;
let maxScore = Number(localStorage.getItem("maxScore") || 0);

// listener koji pokrece igricu na space
document.addEventListener("keydown", (e) => {
  if (e.code === "Space" && gameState === "start") {
    clearCanvas();
    drawBricks();
    drawScore();
    drawPaddle();
    drawBall();
    gameState = "ongoing";
  }
});

drawHomeScreen();

// crtanje loptice
function drawBall() {
  ctx.fillStyle = "white";
  ctx.fillRect(
    centerX - BALL_SIZE / 2,
    c.height - PADDLE_HEIGHT - 25 - BALL_SIZE,
    BALL_SIZE,
    BALL_SIZE,
  );
}

// crtanje palice
function drawPaddle() {
  ctx.fillStyle = "white";
  ctx.fillRect(
    centerX - PADDLE_WIDTH / 2,
    c.height - PADDLE_HEIGHT - 25,
    PADDLE_WIDTH,
    PADDLE_HEIGHT,
  );
}

// crtanje pocetne stranice s tekstom
function drawHomeScreen() {
  // crtanje imena igrice s zadanim svojstvima
  ctx.fillStyle = "white";
  ctx.font = "bold 36px Helvetica";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("BREAKOUT", centerX, centerY);

  // crtanje teksta za start igrice s zadanim svojstvima
  ctx.font = "italic bold 18px Helvetica";
  ctx.fillText("Press SPACE to begin", centerX, centerY + 36 / 2 + 10 + 18 / 2);
}

// crtanje game over teksta
function drawGameOver() {
  ctx.fillStyle = "yellow";
  ctx.font = "bold 40px Helvetica";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("GAME OVER", centerX, centerY);
}

// makni sve crteze iz canvasa
function clearCanvas() {
  ctx.clearRect(0, 0, c.width, c.height);
}

// prikaz trenutnih i maksimalnih bodova
function drawScore() {
  ctx.fillStyle = "white";
  ctx.font = "18px Helvetica";
  ctx.textBaseline = "top";

  ctx.textAlign = "left";
  ctx.fillText(`Trenutni broj bodova: ${currentScore}`, 20, 20);

  ctx.textAlign = "right";
  ctx.fillText(`Maksimalni broj bodova: ${maxScore}`, c.width - 100, 20);
}

// funkcija za azuriranje max broja bodova
function updateMaxScore() {
  if (currentScore > maxScore) {
    maxScore = currentScore;
    localStorage.setItem("maxScore", maxScore);
  }
}

// crtanje svih cigli
function drawBricks() {
  let brickStartY = BRICK_START_Y;
  for (let i = 0; i < BRICK_ROWS; i++) {
    drawLineOfBricks(BRICK_START_X, brickStartY, `rgb(${BRICK_COLORS[i]})`);
    brickStartY += BRICK_HEIGHT + BRICK_DISTANCE_Y;
  }
}

// crtanje samo jednog retka cigli s zadanom bojom
function drawLineOfBricks(x, y, color) {
  ctx.fillStyle = color;
  for (let i = 0; i < BRICK_COLUMNS; i++) {
    ctx.fillRect(x, y, BRICK_WIDTH, BRICK_HEIGHT);
    x += BRICK_WIDTH + BRICK_DISTANCE_X;
  }
}
