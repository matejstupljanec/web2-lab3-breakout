// canvas element
const c = document.getElementById("myCanvas");

// kontekst iscrtavanja
const ctx = c.getContext("2d");

// srediste x i y osi canvasa
const centerX = c.width / 2;
const centerY = c.height / 2;

// crtanje imena igrice s zadanim svojstvima
ctx.fillStyle = "white";
ctx.font = "bold 36px Helvetica";
ctx.textAlign = "center";
ctx.textBaseline = "middle";
ctx.fillText("BREAKOUT", centerX, centerY);

// crtanje teksta za start igrice s zadanim svojstvima
ctx.font = "italic bold 18px Helvetica";
ctx.fillText("Press SPACE to begin", centerX, centerY + 36 / 2 + 10 + 18 / 2);
