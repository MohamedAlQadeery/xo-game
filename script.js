// XO Game logic

const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const scoreXText = document.getElementById("scoreX");
const scoreOText = document.getElementById("scoreO");
const scoreDrawText = document.getElementById("scoreDraw");
const restartBtn = document.getElementById("restartBtn");
const resetBtn = document.getElementById("resetBtn");

// Every row, column and diagonal that wins the game
const winningLines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6],            // diagonals
];

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameOver = false;
let scores = { X: 0, O: 0, draw: 0 };

function updateScoreboard() {
  scoreXText.textContent = scores.X;
  scoreOText.textContent = scores.O;
  scoreDrawText.textContent = scores.draw;
}

// Returns the winning line (3 indexes), or null if nobody has won
function checkWinner() {
  for (const line of winningLines) {
    const [a, b, c] = line;
    if (board[a] !== "" && board[a] === board[b] && board[a] === board[c]) {
      return line;
    }
  }
  return null;
}

function highlightLine(line) {
  line.forEach((index) => cells[index].classList.add("win"));
}

function isDraw() {
  return board.every((value) => value !== "");
}

function handleCellClick(event) {
  const cell = event.target;
  const index = Number(cell.dataset.index);

  // Ignore clicks when the game ended or the cell is already used
  if (gameOver || board[index] !== "") {
    return;
  }

  board[index] = currentPlayer;
  cell.textContent = currentPlayer;

  const winningLine = checkWinner();
  if (winningLine) {
    highlightLine(winningLine);
    statusText.textContent = `Player ${currentPlayer} wins!`;
    scores[currentPlayer]++;
    updateScoreboard();
    gameOver = true;
    return;
  }

  if (isDraw()) {
    statusText.textContent = "It's a draw!";
    scores.draw++;
    updateScoreboard();
    gameOver = true;
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.textContent = `Player ${currentPlayer}'s turn`;
}

cells.forEach((cell) => {
  cell.addEventListener("click", handleCellClick);
});

// Start a new round but keep the scores
function restartGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameOver = false;
  cells.forEach((cell) => {
    cell.textContent = "";
    cell.classList.remove("win");
  });
  statusText.textContent = "Player X's turn";
}

// Set all scores back to 0 and start a new round
function resetScores() {
  scores = { X: 0, O: 0, draw: 0 };
  updateScoreboard();
  restartGame();
}

restartBtn.addEventListener("click", restartGame);
resetBtn.addEventListener("click", resetScores);
