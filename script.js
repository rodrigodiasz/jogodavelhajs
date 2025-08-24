class TicTacToe {
  constructor() {
    this.board = Array(9).fill("");
    this.currentPlayer = "X";
    this.gameActive = true;
    this.winningCombinations = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8], 
      [0, 4, 8],
      [2, 4, 6],
    ];

    this.initializeGame();
  }

  initializeGame() {
    this.cells = document.querySelectorAll(".cell");
    this.currentPlayerElement = document.getElementById("currentPlayer");
    this.statusElement = document.getElementById("status");
    this.resetButton = document.getElementById("resetBtn");

    this.cells.forEach((cell) => {
      cell.addEventListener("click", (e) => this.handleCellClick(e));
    });

    this.resetButton.addEventListener("click", () => this.resetGame());

    this.updateDisplay();
  }

  handleCellClick(event) {
    const cell = event.target;
    const index = parseInt(cell.getAttribute("data-index"));

    if (this.board[index] !== "" || !this.gameActive) {
      return;
    }

    this.makeMove(index);
  }

  makeMove(index) {
    this.board[index] = this.currentPlayer;
    this.cells[index].textContent = this.currentPlayer;

    if (this.currentPlayer === "X") {
      this.cells[index].classList.add("text-blue-400");
    } else {
      this.cells[index].classList.add("text-red-400");
    }

    if (this.checkWin()) {
      this.gameActive = false;
      this.statusElement.textContent = `Jogador ${this.currentPlayer} venceu!`;
      this.statusElement.classList.add("text-green-400");
      this.highlightWinningCells();
      return;
    }

    if (this.checkDraw()) {
      this.gameActive = false;
      this.statusElement.textContent = "Empate!";
      this.statusElement.classList.add("text-yellow-400");
      return;
    }

    this.switchPlayer();
    this.updateDisplay();
  }

  checkWin() {
    return this.winningCombinations.some((combination) => {
      const [a, b, c] = combination;
      return (
        this.board[a] &&
        this.board[a] === this.board[b] &&
        this.board[a] === this.board[c]
      );
    });
  }

  checkDraw() {
    return this.board.every((cell) => cell !== "");
  }

  highlightWinningCells() {
    const winningCombination = this.winningCombinations.find((combination) => {
      const [a, b, c] = combination;
      return (
        this.board[a] &&
        this.board[a] === this.board[b] &&
        this.board[a] === this.board[c]
      );
    });

    if (winningCombination) {
      winningCombination.forEach((index) => {
        this.cells[index].classList.add("winner", "bg-green-500/50");
      });
    }
  }

  switchPlayer() {
    this.currentPlayer = this.currentPlayer === "X" ? "O" : "X";
  }

  updateDisplay() {
    this.currentPlayerElement.textContent = this.currentPlayer;

    if (this.currentPlayer === "X") {
      this.currentPlayerElement.className =
        "ml-2 text-2xl font-bold text-blue-400";
    } else {
      this.currentPlayerElement.className =
        "ml-2 text-2xl font-bold text-red-400";
    }
  }

  resetGame() {
    this.board = Array(9).fill("");
    this.currentPlayer = "X";
    this.gameActive = true;

    this.cells.forEach((cell) => {
      cell.textContent = "";
      cell.classList.remove(
        "text-blue-400",
        "text-red-400",
        "winner",
        "bg-green-500/50"
      );
    });

    this.statusElement.textContent = "";
    this.statusElement.classList.remove("text-green-400", "text-yellow-400");

    this.updateDisplay();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  new TicTacToe();
});
