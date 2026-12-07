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

// pozicije cigli za crtanje
const BRICK_START_X = 15;
const BRICK_START_Y = 60;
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

let gameState = "start";

document.addEventListener("keydown", (e) => {
  if (e.code === "Space" && gameState === "start") {
    clearCanvas();
    drawBricks();
    gameState = "ongoing";
  }
});

drawHomeScreen();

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

// makni sve crteze in canvasa
function clearCanvas() {
  ctx.clearRect(0, 0, c.width, c.height);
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
