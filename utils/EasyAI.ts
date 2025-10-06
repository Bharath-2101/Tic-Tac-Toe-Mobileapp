interface cell {
  row: number;
  col: number;
}

const EasyAI = (board: string[][]): cell | null => {
  const emptyCells: cell[] = [];

  board.forEach((row, rowIndex) => {
    row.forEach((cell, colIndex) => {
      if (cell == "") {
        emptyCells.push({ row: rowIndex, col: colIndex });
      }
    });
  });

  if (emptyCells.length === 0) return null;

  const pick = Math.floor(Math.random() * emptyCells.length);

  return emptyCells[pick];
};
