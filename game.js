// Game Logic for Profile

// Toggle Game Panel
document.getElementById('playGameButton').addEventListener('click', () => {
  const gamePanel = document.getElementById('gamePanel');
  gamePanel.style.display = gamePanel.style.display === 'none' ? 'block' : 'none';
});

// Game Switching
document.getElementById('snakeBtn').addEventListener('click', () => {
  document.getElementById('snakeGame').style.display = 'block';
  document.getElementById('tictactoeGame').style.display = 'none';
});
document.getElementById('tictactoeBtn').addEventListener('click', () => {
  document.getElementById('snakeGame').style.display = 'none';
  document.getElementById('tictactoeGame').style.display = 'block';
});

// Snake Game Logic
const canvas = document.getElementById('snakeCanvas');
const ctx = canvas.getContext('2d');
const gridSize = 20;
const tileCount = canvas.width / gridSize;

let snake = [{x: 10, y: 10}];
let food = {x: 15, y: 15};
let dx = 0;
let dy = 0;
let score = 0;
let highScore = localStorage.getItem('snakeHighScore') || 0;
let gameRunning = false;
let gameInterval;

const scoreDisplay = document.getElementById('score');
const highScoreDisplay = document.getElementById('highScore');
const startButton = document.getElementById('startSnake');

highScoreDisplay.textContent = `High Score: ${highScore}`;

function drawGame() {
  ctx.fillStyle = '#f9fbff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Draw snake
  ctx.fillStyle = '#4a90e2';
  for (let segment of snake) {
    ctx.fillRect(segment.x * gridSize, segment.y * gridSize, gridSize - 2, gridSize - 2);
  }

  // Draw food
  ctx.fillStyle = '#50c3a0';
  ctx.fillRect(food.x * gridSize, food.y * gridSize, gridSize - 2, gridSize - 2);
}

function moveSnake() {
  const head = {x: snake[0].x + dx, y: snake[0].y + dy};
  snake.unshift(head);

  if (head.x === food.x && head.y === food.y) {
    score++;
    scoreDisplay.textContent = `Điểm: ${score}`;
    food = {x: Math.floor(Math.random() * tileCount), y: Math.floor(Math.random() * tileCount)};
  } else {
    snake.pop();
  }
}

function checkCollision() {
  const head = snake[0];
  if (head.x < 0 || head.x >= tileCount || head.y < 0 || head.y >= tileCount) {
    return true;
  }
  for (let i = 1; i < snake.length; i++) {
    if (head.x === snake[i].x && head.y === snake[i].y) {
      return true;
    }
  }
  return false;
}

function gameLoop() {
  if (!gameRunning) return;
  moveSnake();
  if (checkCollision()) {
    gameRunning = false;
    clearInterval(gameInterval);
    if (score > highScore) {
      highScore = score;
      localStorage.setItem('snakeHighScore', highScore);
      highScoreDisplay.textContent = `High Score: ${highScore}`;
    }
    alert(`Game Over! Điểm: ${score}`);
    resetGame();
    return;
  }
  drawGame();
}

function resetGame() {
  snake = [{x: 10, y: 10}];
  dx = 0;
  dy = 0;
  score = 0;
  scoreDisplay.textContent = `Điểm: ${score}`;
  food = {x: 15, y: 15};
  drawGame();
}

startButton.addEventListener('click', () => {
  if (!gameRunning) {
    gameRunning = true;
    resetGame();
    gameInterval = setInterval(gameLoop, 200);
  }
});

document.addEventListener('keydown', (e) => {
  if (!gameRunning) return;
  if (e.key === 'ArrowLeft' && dx === 0) { dx = -1; dy = 0; }
  if (e.key === 'ArrowUp' && dy === 0) { dx = 0; dy = -1; }
  if (e.key === 'ArrowRight' && dx === 0) { dx = 1; dy = 0; }
  if (e.key === 'ArrowDown' && dy === 0) { dx = 0; dy = 1; }
});

drawGame();

// Tic-Tac-Toe Logic
let tictactoeBoard = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = 'X';
let gameActive = true;
const statusDisplay = document.getElementById('tictactoeStatus');
const cells = document.querySelectorAll('.cell');
const resetButton = document.getElementById('resetTictactoe');

const winningConditions = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

function handleCellClick(event) {
  const clickedCell = event.target;
  const clickedCellIndex = parseInt(clickedCell.getAttribute('data-index'));

  if (tictactoeBoard[clickedCellIndex] !== '' || !gameActive) {
    return;
  }

  tictactoeBoard[clickedCellIndex] = currentPlayer;
  clickedCell.textContent = currentPlayer;

  checkResult();
}

function checkResult() {
  let roundWon = false;
  for (let i = 0; i < winningConditions.length; i++) {
    const winCondition = winningConditions[i];
    let a = tictactoeBoard[winCondition[0]];
    let b = tictactoeBoard[winCondition[1]];
    let c = tictactoeBoard[winCondition[2]];
    if (a === '' || b === '' || c === '') {
      continue;
    }
    if (a === b && b === c) {
      roundWon = true;
      break;
    }
  }

  if (roundWon) {
    statusDisplay.textContent = `Người chơi ${currentPlayer} thắng!`;
    gameActive = false;
    return;
  }

  let roundDraw = !tictactoeBoard.includes('');
  if (roundDraw) {
    statusDisplay.textContent = 'Hòa!';
    gameActive = false;
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  statusDisplay.textContent = `Lượt của ${currentPlayer}`;
}

function resetTictactoeGame() {
  tictactoeBoard = ['', '', '', '', '', '', '', '', ''];
  gameActive = true;
  currentPlayer = 'X';
  statusDisplay.textContent = `Lượt của ${currentPlayer}`;
  cells.forEach(cell => cell.textContent = '');
}

cells.forEach(cell => cell.addEventListener('click', handleCellClick));
resetButton.addEventListener('click', resetTictactoeGame);