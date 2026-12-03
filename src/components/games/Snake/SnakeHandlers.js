// see: https://gist.github.com/straker/ff00b4b49669ad3dec890306d348adc4
import { getRandomInt } from "../../../utils/data/getRandomInt.js";

let isRunning = false;

let grid = 16;
let count = 0;
let score = 0;

let snake = {
  x: 160,
  y: 160,

  dx: grid,
  dy: 0,

  cells: [],
  maxCells: 4,
};

let apple = { x: 320, y: 320 };

let canvas;
let context;

let scoreLabel;
let window;

const initiate = (component) => {
  canvas = component
    .shadowRoot
    .querySelector("#game");
  
  context = canvas.getContext("2d");
  context.font = "24px ChiKareGo";
  context.fillText("Press Space to start the game", 70, 170);
  context.fillText("Press Space again to pause", 85, 200);
  context.fillText("Press Enter to restart", 110, 230);

  scoreLabel = component
    .shadowRoot
    .querySelector("#score-label");
  window = component
    .getRootNode()
    .querySelector("window-container");
};

const placeApple = () => {
  apple.x = getRandomInt(0, 25) * grid;
  apple.y = getRandomInt(0, 25) * grid;
};

const reset = () => {
  snake.x = 160;
  snake.y = 160;
  snake.cells = [];
  snake.maxCells = 4;
  snake.dx = grid;
  snake.dy = 0;

  placeApple();

  score = 0;
  scoreLabel.innerText = score;
};

const main = () => {
  if (!isRunning) return;
  requestAnimationFrame(main);

  if (count++ < 20) return;

  count = 0;
  context.clearRect(0, 0, canvas.width, canvas.height);

  snake.x += snake.dx;
  snake.y += snake.dy;

  if (snake.x < 0) {
    snake.x = canvas.width - grid;
  } else if (snake.x >= canvas.width) {
    snake.x = 0;
  }

  if (snake.y < 0) {
    snake.y = canvas.height - grid;
  } else if (snake.y >= canvas.height) {
    snake.y = 0;
  }

  snake.cells.unshift({ x: snake.x, y: snake.y });

  if (snake.cells.length > snake.maxCells) snake.cells.pop();

  context.fillStyle = "black";
  context.fillRect(apple.x, apple.y, grid - 1, grid - 1);

  snake.cells.forEach((cell, index) => {
    context.fillRect(cell.x, cell.y, grid - 1, grid - 1);

    if (cell.x === apple.x && cell.y === apple.y) {
      snake.maxCells++;
      placeApple();
      score++;
      scoreLabel.innerText = score;
    }

    for (let i = index + 1; i < snake.cells.length; i++) {
      if (cell.x === snake.cells[i].x && cell.y === snake.cells[i].y) {
        reset();
      }
    }
  });
};

const handleSnakeMove = (e) => {
  if (!isRunning) return;

  if (e.which === 37 && snake.dx === 0) {
    snake.dx = -grid;
    snake.dy = 0;
  }
  else if (e.which === 38 && snake.dy === 0) {
    snake.dy = -grid;
    snake.dx = 0;
  }
  else if (e.which === 39 && snake.dx === 0) {
    snake.dx = grid;
    snake.dy = 0;
  }
  else if (e.which === 40 && snake.dy === 0) {
    snake.dy = grid;
    snake.dx = 0;
  }
};

const handleGameStateChange = (e) => {
  if (window.style.display === "" || window.style.display === "none") return;

  if (e.which === 32 && isRunning === false) {
    isRunning = true;
    requestAnimationFrame(main);
  } else if (e.which === 32 && isRunning === true) {
    isRunning = false;
    context.fillRect(0, 375, 75, 25);
    context.fillStyle = "white";
    context.fillText("PAUSED", 5, 395);
  } else if (e.which === 13) {
    context.clearRect(0, 0, canvas.width, canvas.height);
    reset();

    // This is an intentionally induced error to stop the 
    // snake speeding up on restart while unpaused
    isRunning === false ? isRunning = true : _;

    requestAnimationFrame(main);
  }
};

const handleClose = () => {
  if (!isRunning) return;
  isRunning = false;
  context.fillRect(0, 375, 75, 25);
  context.fillStyle = "white";
  context.fillText("PAUSED", 5, 395);
};

export { initiate, handleSnakeMove, handleGameStateChange, handleClose }