interface cell {
  row: number;
  col: number;
}

function checkWin(board: string[][]): string | null {
  const size = board.length;

  for (let i = 0; i < size; i++) {
    if (board[i][0] && board[i].every((cell) => cell === board[i][0])) {
      return board[i][0];
    }
  }

  for (let i = 0; i < size; i++) {
    if (board[0][i] && board.every((row) => row[i] === board[0][i])) {
      return board[0][i];
    }
  }

  if (board[0][0] && board.every((row, idx) => row[idx] === board[0][0])) {
    return board[0][0];
  }

  if (
    board[0][size - 1] &&
    board.every((row, idx) => row[size - 1 - idx] === board[0][size - 1])
  ) {
    return board[0][size - 1];
  }

  return null;
}

function isBoardFull(board: string[][]): boolean {
  return board.every((row) =>
    row.every((cell) => cell !== null && cell !== "")
  );
}

export { checkWin, isBoardFull };

const HardAI = (
  board: string[][],
  ai: string = "O",
  player: string = "X"
): cell | null => {
  let bestScore = -Infinity;
  let bestMove: cell | null = null;

  for (let r = 0; r < board.length; r++) {
    for (let c = 0; c < board[r].length; c++) {
      if (!board[r][c]) {
        board[r][c] = ai;
        const score = minimax(board, 0, false, ai, player);
        board[r][c] = "";
        if (score > bestScore) {
          bestScore = score;
          bestMove = { row: r, col: c };
        }
      }
    }
  }
  return bestMove;
};

function minimax(
  board: string[][],
  depth: number,
  isMaximizing: boolean,
  ai: string,
  player: string
): number {
  const winner = checkWin(board);
  if (winner === ai) return 10 - depth;
  if (winner === player) return depth - 10;
  if (isBoardFull(board)) return 0;

  if (isMaximizing) {
    let bestScore = -Infinity;
    for (let r = 0; r < board.length; r++) {
      for (let c = 0; c < board[r].length; c++) {
        if (!board[r][c]) {
          board[r][c] = ai;
          const score = minimax(board, depth + 1, false, ai, player);
          board[r][c] = "";
          bestScore = Math.max(score, bestScore);
        }
      }
    }
    return bestScore;
  } else {
    let bestScore = Infinity;
    for (let r = 0; r < board.length; r++) {
      for (let c = 0; c < board[r].length; c++) {
        if (!board[r][c]) {
          board[r][c] = player;
          const score = minimax(board, depth + 1, true, ai, player);
          board[r][c] = "";
          bestScore = Math.min(score, bestScore);
        }
      }
    }
    return bestScore;
  }
}
