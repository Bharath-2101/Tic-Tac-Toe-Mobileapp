import { FirstTurnValue } from "@/app/Game";
import { CellValue } from "@/components/GameBoard";

export type ResetOption = "AGAIN" | "RESET";

export const Reset = (
  Option: ResetOption,
  setBoard: React.Dispatch<React.SetStateAction<CellValue[][]>>,
  setTurn: React.Dispatch<React.SetStateAction<FirstTurnValue>>,
  firstTurn: FirstTurnValue,
  setGameStatus: React.Dispatch<React.SetStateAction<string>>,
  setStopGame: React.Dispatch<React.SetStateAction<boolean>>,
  setOWins: React.Dispatch<React.SetStateAction<number>>,
  setXWins: React.Dispatch<React.SetStateAction<number>>,
  Rows: number,
  Cols: number
): void => {
  if (Option === "RESET") {
    console.log("I am in reset if");
    setOWins(0);
    setXWins(0);
  }

  setTurn(firstTurn);
  setGameStatus("");
  setStopGame(false);

  console.log("I am at up of setBoard");

  const emptyBoard: CellValue[][] = Array.from({ length: Rows }, () =>
    Array.from({ length: Cols }, () => "")
  );
  setBoard(emptyBoard);
  console.log("I am at below of setBoard");
};
