import { CellValue } from "@/components/GameBoard";
import { EasyAI } from "./EasyAI";
import { HardAI, MediumAI, Player } from "./Minimax";

export type DiffcultyValue = "EASY" | "MEDIUM" | "HARD";

export interface ComputerChoiceReturnProps {
  rowIndex: number;
  colIndex: number;
}

export const ComputerChoice = (
  Diffculty: DiffcultyValue,
  Board: CellValue[][],
  AIPlayer: Player
): ComputerChoiceReturnProps | null => {
  let selectedTile: ComputerChoiceReturnProps | null = null;
  if (Diffculty === "EASY") {
    selectedTile = EasyAI(Board);
  } else if (Diffculty === "MEDIUM") {
    selectedTile = MediumAI(Board, AIPlayer);
  } else {
    selectedTile = HardAI(Board, AIPlayer);
  }

  return selectedTile;
};
