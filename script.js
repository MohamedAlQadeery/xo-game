// XO Game logic

const cells = document.querySelectorAll(".cell");

function handleCellClick(event) {
  const cell = event.target;
  cell.textContent = "X";
}

cells.forEach((cell) => {
  cell.addEventListener("click", handleCellClick);
});
