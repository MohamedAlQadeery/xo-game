// XO Game logic

const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";

function handleCellClick(event) {
  const cell = event.target;
  const index = Number(cell.dataset.index);

  // Ignore clicks on a cell that is already used
  if (board[index] !== "") {
    return;
  }

  board[index] = currentPlayer;
  cell.textContent = currentPlayer;

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.textContent = `Player ${currentPlayer}'s turn`;
}

cells.forEach((cell) => {
  cell.addEventListener("click", handleCellClick);
});
