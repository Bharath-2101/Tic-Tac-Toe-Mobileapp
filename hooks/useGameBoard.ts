import { FirstTurnValue } from "@/app/Game";
import { CellValue } from "@/components/GameBoard";
import { CheckResult, WinningNodesProps } from "@/utils/CheckResult";
import {
  ComputerChoice,
  ComputerChoiceReturnProps,
  DiffcultyValue,
} from "@/utils/ComputerChoice";
import { useEffect, useRef, useState } from "react";

interface GameBoardLogicProps {
  DIFFCULTY: string | string[];
  MODE: string | string[];
  LAYOUT: string | string[];
  firstTurn: FirstTurnValue;
  stopGame: boolean;
  setStopGame: React.Dispatch<React.SetStateAction<boolean>>;
  setGameStatus: React.Dispatch<React.SetStateAction<string>>;
}

const useGameBoard = ({
  DIFFCULTY,
  MODE,
  LAYOUT,
  firstTurn,
  stopGame,
  setStopGame,
  setGameStatus,
}: GameBoardLogicProps) => {
  const [turn, setTurn] = useState<FirstTurnValue>(firstTurn);
  const isProcessing = useRef(false);
  const [winningNodes, setWinningNodes] = useState<WinningNodesProps[] | null>(
    null
  );
  const [oWins, setOWins] = useState<number>(0);
  const [xWins, setXWins] = useState<number>(0);

  const singlePlayer = MODE === "SOLO";
  const Rows = LAYOUT === "3X3" ? 3 : 5;
  const Cols = Rows;

  const [board, setBoard] = useState<CellValue[][]>(
    Array.from({ length: Rows }, () => Array.from({ length: Cols }, () => ""))
  );

  useEffect(() => {
    setTurn(firstTurn);
  }, [firstTurn]);

  const AnnounceTheCheckResult = (Board: CellValue[][]): boolean => {
    const { HaltGame, GameStatus, GameWinner, WinningNodes } =
      CheckResult(Board);

    setStopGame(HaltGame);
    setWinningNodes(WinningNodes);

    if (GameStatus === "FINISHED") {
      setGameStatus(`The Winner is ${GameWinner}`);
      GameWinner === "X"
        ? setXWins((prev) => prev + 1)
        : setOWins((prev) => prev + 1);
    } else if (GameStatus === "DRAW") {
      setGameStatus("The Game is Draw");
    }
    return HaltGame;
  };

  const handleCellPress = (rowIndex: number, colIndex: number): void => {
    if (stopGame || isProcessing.current) return;
    if (board[rowIndex][colIndex] !== "") return;

    isProcessing.current = true;

    const newBoard = board.map((row, rIdx) =>
      rIdx === rowIndex
        ? row.map((cell, cIdx) => (cIdx === colIndex ? turn : cell))
        : row
    );

    setBoard(newBoard);
    const playerHalted = AnnounceTheCheckResult(newBoard);

    if (singlePlayer && !playerHalted) {
      const selectedTile: ComputerChoiceReturnProps | null = ComputerChoice(
        DIFFCULTY as DiffcultyValue,
        newBoard,
        firstTurn === "X" ? "O" : "X"
      );

      if (selectedTile === null) {
        isProcessing.current = false;
        return;
      }

      setTimeout(() => {
        const comNewBoard = newBoard.map((row, rIdx) =>
          rIdx === selectedTile.rowIndex
            ? row.map((cell, cIdx) =>
                cIdx === selectedTile.colIndex
                  ? turn === "X"
                    ? "O"
                    : "X"
                  : cell
              )
            : row
        );

        setBoard(comNewBoard);
        AnnounceTheCheckResult(comNewBoard);
        setTurn(turn);
        isProcessing.current = false;
      }, 700);
    } else {
      setTurn(turn === "X" ? "O" : "X");
      isProcessing.current = false;
    }
  };

  const resetGame = (option: "AGAIN" | "RESET") => {
    if (option === "RESET") {
      setOWins(0);
      setXWins(0);
    }

    setTurn(firstTurn);
    setGameStatus("");
    setStopGame(false);
    setWinningNodes(null);
    const emptyBoard: CellValue[][] = Array.from({ length: Rows }, () =>
      Array.from({ length: Cols }, () => "")
    );
    setBoard(emptyBoard);
  };
  return {
    board,
    turn,
    winningNodes,
    oWins,
    xWins,
    rowCount: Rows,
    colCount: Cols,
    handleCellPress,
    resetGame,
    setBoard,
    setTurn,
    setOWins,
    setXWins,
  };
};

export default useGameBoard;
