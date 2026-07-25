const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const box = 20;
let snake, direction, food, score, level, speed, game, paused;
let highScore = localStorage.getItem("snakeHighScore") || 0;

document.getElementById("highScore").innerText = highScore;

function initGame() {
  snake = [{ x: 10 * box, y: 10 * box }];
  direction = "RIGHT";
  food = randomPosition();
  score = 0;
  level = 1;
  speed = 150;
  paused = false;
  updateHUD();
  if (game) clearInterval(game);
  game = setInterval(draw, speed);
}

function randomPosition() {
  return {
    x: Math.floor(Math.random() * 30) * box,
    y: Math.floor(Math.random() * 30) * box
  };
}

document.addEventListener("keydown", changeDirection);

function changeDirection(e) {
  if (e.key === "ArrowUp" && direction !== "DOWN") direction = "UP";
  else if (e.key === "ArrowDown" && direction !== "UP") direction = "DOWN";
  else if (e.key === "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";
  else if (e.key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT";
}

function draw() {
  if (paused) return;

  ctx.fillStyle = "#111";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Draw Snake
  for (let i = 0; i < snake.length; i++) {
    ctx.fillStyle = i === 0 ? "#00ffcc" : "#008877";
    ctx.fillRect(snake[i].x, snake[i].y, box, box);
  }

  // Draw Food
  ctx.fillStyle = "red";
  ctx.fillRect(food.x, food.y, box, box);

  let headX = snake[0].x;
  let headY = snake[0].y;

  if (direction === "UP") headY -= box;
  if (direction === "DOWN") headY += box;
  if (direction === "LEFT") headX -= box;
  if (direction === "RIGHT") headX += box;

  // Collision with wall
  if (
    headX < 0 ||
    headY < 0 ||
    headX >= canvas.width ||
    headY >= canvas.height ||
    collision({ x: headX, y: headY }, snake)
  ) {
    gameOver();
    return;
  }

  let newHead = { x: headX, y: headY };

  // Eat Food
  if (headX === food.x && headY === food.y) {
    score += 10;
    food = randomPosition();
    levelUp();
  } else {
    snake.pop();
  }

  snake.unshift(newHead);
  updateHUD();
}

function collision(head, array) {
  return array.some(segment => segment.x === head.x && segment.y === head.y);
}

function levelUp() {
  if (score % 50 === 0) {
    level++;
    speed -= 10;
    clearInterval(game);
    game = setInterval(draw, speed);
  }
}

function updateHUD() {
  document.getElementById("score").innerText = score;
  document.getElementById("level").innerText = level;
}

function gameOver() {
  clearInterval(game);

  if (score > highScore) {
    localStorage.setItem("snakeHighScore", score);
  }

  alert("Game Over! Score: " + score);
  initGame();
}

function togglePause() {
  paused = !paused;
}

function restartGame() {
  initGame();
}

initGame();
