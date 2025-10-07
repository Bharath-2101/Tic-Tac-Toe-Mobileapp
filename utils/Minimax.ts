import { CellValue } from "@/components/GameBoard";
import { CheckResult } from "./CheckResult";
import { ComputerChoiceReturnProps } from "./ComputerChoice";

export type Player = "X" | "O";

const opponent = (player: Player): Player => (player === "X" ? "O" : "X");

const evaluate = (board: CellValue[][], aiPlayer: Player): number => {
  const { GameWinner } = CheckResult(board);
  if (GameWinner === aiPlayer) return 10;
  if (GameWinner === opponent(aiPlayer)) return -10;
  return 0;
};

const getAvailableMoves = (
  board: CellValue[][]
): ComputerChoiceReturnProps[] => {
  const moves: ComputerChoiceReturnProps[] = [];
  board.forEach((row, rIdx) =>
    row.forEach((cell, cIdx) => {
      if (cell === "") moves.push({ rowIndex: rIdx, colIndex: cIdx });
    })
  );
  return moves;
};

const makeMove = (
  board: CellValue[][],
  move: ComputerChoiceReturnProps,
  player: Player
): CellValue[][] => {
  const newBoard = board.map((row) => [...row]);
  newBoard[move.rowIndex][move.colIndex] = player;
  return newBoard;
};

const minimax = (
  board: CellValue[][],
  depth: number,
  maxDepth: number,
  isMaximizing: boolean,
  aiPlayer: Player
): { score: number; move: ComputerChoiceReturnProps | null } => {
  const terminal = CheckResult(board);
  if (terminal.HaltGame || depth === maxDepth) {
    return { score: evaluate(board, aiPlayer), move: null };
  }

  const moves = getAvailableMoves(board);

  if (isMaximizing) {
    let maxEval = -Infinity;
    let bestMoves: ComputerChoiceReturnProps[] = [];

    for (const move of moves) {
      const newBoard = makeMove(board, move, aiPlayer);
      const evalResult = minimax(
        newBoard,
        depth + 1,
        maxDepth,
        false,
        aiPlayer
      );
      if (evalResult.score > maxEval) {
        maxEval = evalResult.score;
        bestMoves = [move];
      } else if (evalResult.score === maxEval) {
        bestMoves.push(move);
      }
    }

    const chosenMove = bestMoves[Math.floor(Math.random() * bestMoves.length)];
    return { score: maxEval, move: chosenMove };
  } else {
    let minEval = Infinity;
    let bestMoves: ComputerChoiceReturnProps[] = [];
    const opp = opponent(aiPlayer);

    for (const move of moves) {
      const newBoard = makeMove(board, move, opp);
      const evalResult = minimax(newBoard, depth + 1, maxDepth, true, aiPlayer);
      if (evalResult.score < minEval) {
        minEval = evalResult.score;
        bestMoves = [move];
      } else if (evalResult.score === minEval) {
        bestMoves.push(move);
      }
    }

    const chosenMove = bestMoves[Math.floor(Math.random() * bestMoves.length)];
    return { score: minEval, move: chosenMove };
  }
};

export const MediumAI = (
  board: CellValue[][],
  aiPlayer: Player
): ComputerChoiceReturnProps | null => {
  return minimax(board, 0, 1, true, aiPlayer).move;
};

export const HardAI = (
  board: CellValue[][],
  aiPlayer: Player
): ComputerChoiceReturnProps | null => {
  return minimax(board, 0, Infinity, true, aiPlayer).move;
};
