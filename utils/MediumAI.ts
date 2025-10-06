interface cell {
  row: number;
  col: number;
}

// ----- Helper functions (same as before) -----
function checkWinner(board: string[][]): string | null {
  const N = board.length;
  // Check rows and columns
  for (let i = 0; i < N; i++) {
    if (board[i][0] && board[i].every((cell) => cell === board[i][0]))
      return board[i][0];
    if (board[0][i] && board.every((row) => row[i] === board[0][i]))
      return board[0][i];
  }
  // Diags
  if (board[0][0] && board.every((row, i) => row[i] === board[0][0]))
    return board[0][0];
  if (
    board[0][N - 1] &&
    board.every((row, i) => row[N - 1 - i] === board[0][N - 1])
  )
    return board[0][N - 1];
  return null;
}

function isFull(board: string[][]): boolean {
  return board.every((row) => row.every((cell) => cell));
}

// ----- Minimax with Depth Limit -----
function minimaxLimited(
  board: string[][],
  depth: number,
  maxDepth: number,
  maximizing: boolean,
  ai: string,
  human: string
): number {
  const winner = checkWinner(board);
  if (winner === ai) return 10 - depth;
  if (winner === human) return depth - 10;
  if (isFull(board)) return 0;
  if (depth >= maxDepth) return 0; // Limit the search so the AI is not unbeatable

  if (maximizing) {
    let bestScore = -Infinity;
    for (let r = 0; r < board.length; r++) {
      for (let c = 0; c < board[r].length; c++) {
        if (!board[r][c]) {
          board[r][c] = ai;
          const score = minimaxLimited(
            board,
            depth + 1,
            maxDepth,
            false,
            ai,
            human
          );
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
          board[r][c] = human;
          const score = minimaxLimited(
            board,
            depth + 1,
            maxDepth,
            true,
            ai,
            human
          );
          board[r][c] = "";
          bestScore = Math.min(score, bestScore);
        }
      }
    }
    return bestScore;
  }
}

const MediumAI = (Board: string[][], ai = "O", human = "X"): cell | null => {
  const maxDepth = 2;
  let bestScore = -Infinity;
  let bestMove: cell | null = null;
  for (let r = 0; r < Board.length; r++) {
    for (let c = 0; c < Board[r].length; c++) {
      if (!Board[r][c]) {
        Board[r][c] = ai;
        const score = minimaxLimited(Board, 0, maxDepth, false, ai, human);
        Board[r][c] = "";
        if (score > bestScore) {
          bestScore = score;
          bestMove = { row: r, col: c };
        }
      }
    }
  }
  return bestMove;
};
