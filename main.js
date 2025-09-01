const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let ball = {
  x: canvas.width / 2,
  y: canvas.height - 50,
  radius: 10,
  dx: 3,
  dy: -4
};

let bumpers = [
  { x: 200, y: 300, r: 30 },
  { x: 400, y: 400, r: 25 },
  { x: 300, y: 600, r: 35 }
];

let paddle = {
  width: 120,
  height: 12,
  x: canvas.width / 2 - 60,
  y: canvas.height - 40,
  dx: 0,
  speed: 7
};

let score = 0;
let rightPressed = false;
let leftPressed = false;

// Controls
document.addEventListener("keydown", keyDownHandler);
document.addEventListener("keyup", keyUpHandler);

function keyDownHandler(e) {
  if (e.key === "ArrowRight" || e.key === "d") rightPressed = true;
  if (e.key === "ArrowLeft" || e.key === "a") leftPressed = true;
}

function keyUpHandler(e) {
  if (e.key === "ArrowRight" || e.key === "d") rightPressed = false;
  if (e.key === "ArrowLeft" || e.key === "a") leftPressed = false;
}

// Draw ball
function drawBall() {
  ctx.beginPath();
  ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
  ctx.fillStyle = "#0ff";
  ctx.fill();
  ctx.closePath();
}

// Draw bumpers
function drawBumpers() {
  ctx.fillStyle = "#ff0";
  bumpers.forEach(b => {
    ctx.beginPath();
    ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.closePath();
  });
}

// Draw paddle
function drawPaddle() {
  ctx.fillStyle = "#f0f";
  ctx.fillRect(paddle.x, paddle.y, paddle.width, paddle.height);
}

// Draw score
function drawScore() {
  ctx.fillStyle = "#fff";
  ctx.font = "20px Arial";
  ctx.fillText("Score: " + score, 20, 30);
}

function update() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  drawBall();
  drawBumpers();
  drawPaddle();
  drawScore();

  ball.x += ball.dx;
  ball.y += ball.dy;

  // Wall collision
  if (ball.x + ball.radius > canvas.width || ball.x - ball.radius < 0) {
    ball.dx *= -1;
  }
  if (ball.y - ball.radius < 0) {
    ball.dy *= -1;
  }

  // Paddle collision
  if (
    ball.y + ball.radius > paddle.y &&
    ball.x > paddle.x &&
    ball.x < paddle.x + paddle.width
  ) {
    ball.dy *= -1;
    // Add some "spin" based on where it hits
    let hitPoint = ball.x - (paddle.x + paddle.width / 2);
    ball.dx = hitPoint * 0.15;
    score += 5;
  }

  // Bottom out
  if (ball.y + ball.radius > canvas.height) {
    alert("Game Over! Final Score: " + score);
    document.location.reload();
  }

  // Bumper collisions
  bumpers.forEach(b => {
    let dx = ball.x - b.x;
    let dy = ball.y - b.y;
    let dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < ball.radius + b.r) {
      ball.dy *= -1;
      score += 10;
    }
  });

  // Paddle movement
  if (rightPressed && paddle.x + paddle.width < canvas.width) {
    paddle.x += paddle.speed;
  }
  if (leftPressed && paddle.x > 0) {
    paddle.x -= paddle.speed;
  }

  requestAnimationFrame(update);
}

update();
