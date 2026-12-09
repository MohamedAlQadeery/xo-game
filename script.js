// XO Game logic

const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

// Every row, column and diagonal that wins the game
const winningLines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6],            // diagonals
];

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameOver = false;

function checkWinner() {
  for (const [a, b, c] of winningLines) {
    if (board[a] !== "" && board[a] === board[b] && board[a] === board[c]) {
      return true;
    }
  }
  return false;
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

  if (checkWinner()) {
    statusText.textContent = `Player ${currentPlayer} wins!`;
    gameOver = true;
    return;
  }

  if (isDraw()) {
    statusText.textContent = "It's a draw!";
    gameOver = true;
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.textContent = `Player ${currentPlayer}'s turn`;
}

cells.forEach((cell) => {
  cell.addEventListener("click", handleCellClick);
});
