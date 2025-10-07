import { CellValue } from "@/components/GameBoard";

interface EmptyCellProps {
  rowIndex: number;
  colIndex: number;
}

export const EasyAI = (Board: CellValue[][]): EmptyCellProps | null => {
  const emptyCells: EmptyCellProps[] = [];

  Board.forEach((row, rowIndex) => {
    row.forEach((cell, colIndex) => {
      if (cell === "") emptyCells.push({ rowIndex, colIndex });
    });
  });

  if (emptyCells.length === 0) {
    return null;
  }

  const randomIndex = Math.floor(Math.random() * emptyCells.length);
  return emptyCells[randomIndex];
};
