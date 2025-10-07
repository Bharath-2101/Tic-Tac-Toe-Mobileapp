import { CellValue } from "@/components/GameBoard";

export interface WinningNodesProps {
  rowIndex: number;
  colIndex: number;
}

interface CheckResultReturnProps {
  HaltGame: boolean;
  GameStatus: "DRAW" | "CONTINUE" | "FINISHED";
  GameWinner: CellValue;
  WinningNodes: WinningNodesProps[] | null;
}

export const CheckResult = (Board: CellValue[][]): CheckResultReturnProps => {
  const N = Board.length;

  for (let i = 0; i < N; i++) {
    if (Board[i][0] && Board[i].every((cell) => cell === Board[i][0])) {
      const winningNodes = Board[i].map((_, colIndex) => ({
        rowIndex: i,
        colIndex,
      }));
      return {
        HaltGame: true,
        GameStatus: "FINISHED",
        GameWinner: Board[i][0],
        WinningNodes: winningNodes,
      };
    }

    if (Board[0][i] && Board.every((row) => row[i] === Board[0][i])) {
      const winningNodes = Board.map((_, rowIndex) => ({
        rowIndex,
        colIndex: i,
      }));
      return {
        HaltGame: true,
        GameStatus: "FINISHED",
        GameWinner: Board[0][i],
        WinningNodes: winningNodes,
      };
    }
  }

  if (Board[0][0] && Board.every((row, i) => row[i] === Board[0][0])) {
    const winningNodes = Board.map((_, i) => ({ rowIndex: i, colIndex: i }));
    return {
      HaltGame: true,
      GameStatus: "FINISHED",
      GameWinner: Board[0][0],
      WinningNodes: winningNodes,
    };
  }

  if (
    Board[0][N - 1] &&
    Board.every((row, i) => row[N - 1 - i] === Board[0][N - 1])
  ) {
    const winningNodes = Board.map((_, i) => ({
      rowIndex: i,
      colIndex: N - 1 - i,
    }));
    return {
      HaltGame: true,
      GameStatus: "FINISHED",
      GameWinner: Board[0][N - 1],
      WinningNodes: winningNodes,
    };
  }

  const isBoardFull = Board.every((row) => row.every((cell) => cell !== ""));

  if (isBoardFull) {
    return {
      HaltGame: true,
      GameStatus: "DRAW",
      GameWinner: "",
      WinningNodes: null,
    };
  }

  return {
    HaltGame: false,
    GameStatus: "CONTINUE",
    GameWinner: "",
    WinningNodes: null,
  };
};
