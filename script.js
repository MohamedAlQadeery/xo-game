// XO Game logic

const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

let currentPlayer = "X";

function handleCellClick(event) {
  const cell = event.target;
  cell.textContent = currentPlayer;

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.textContent = `Player ${currentPlayer}'s turn`;
}

cells.forEach((cell) => {
  cell.addEventListener("click", handleCellClick);
});
