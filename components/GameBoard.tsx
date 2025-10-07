// GameBoard.tsx
import { FirstTurnValue } from "@/app/Game";
import { COLORS, FONTS, SIZES } from "@/constants";
import { WinningNodesProps } from "@/utils/CheckResult";
import React from "react";
import {
  DimensionValue,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from "react-native";
import BoardCell from "./BoardCell";

export type CellValue = "" | "X" | "O";

interface GameBoardProps {
  Style: ViewStyle;
  DIFFCULTY: string | string[];
  MODE: string | string[];
  LAYOUT: string | string[];
  firstTurn: FirstTurnValue;
  stopGame: boolean;
  setStopGame: React.Dispatch<React.SetStateAction<boolean>>;
  setGameStatus: React.Dispatch<React.SetStateAction<string>>;
  board: CellValue[][];
  winningNodes: WinningNodesProps[] | null;
  xWins: number;
  oWins: number;
  rowCount: number;
  colCount: number;
  handleCellPress: (rowIndex: number, colIndex: number) => void;
}

const GameBoard = ({
  Style,
  DIFFCULTY,
  MODE,
  LAYOUT,
  firstTurn,
  stopGame,
  setStopGame,
  setGameStatus,
  board,
  winningNodes,
  xWins,
  oWins,
  rowCount,
  colCount,
  handleCellPress,
}: GameBoardProps) => {
  const rowHeight: DimensionValue = `${2000 / (rowCount * 21)}%`;
  const cellWidth: DimensionValue = `${2000 / (colCount * 21)}%`;

  return (
    <View style={[Style]}>
      <View style={styles.ScoreBoardContainer}>
        <View style={styles.SubContainer}>
          <Text style={styles.PlayerTitle}>PLAYER X</Text>
          <Text style={styles.PlayerScore}>{xWins}</Text>
        </View>
        <View style={styles.SubContainer}>
          <Text style={styles.PlayerTitle}>PLAYER O</Text>
          <Text style={styles.PlayerScore}>{oWins}</Text>
        </View>
      </View>

      <View style={styles.Board}>
        {[...Array(rowCount)].map((_, rowIndex) => (
          <View
            key={`BoardRow-${rowIndex}`}
            style={[{ height: rowHeight }, styles.Row]}
          >
            {[...Array(colCount)].map((_, colIndex) => {
              const isWinningTile =
                winningNodes?.some(
                  (node: WinningNodesProps) =>
                    node.rowIndex === rowIndex && node.colIndex === colIndex
                ) ?? false;

              return (
                <BoardCell
                  key={`BoardCol-${colIndex}`}
                  rowIndex={rowIndex}
                  colIndex={colIndex}
                  cellValue={board[rowIndex][colIndex]}
                  isWinningTile={isWinningTile}
                  cellWidth={cellWidth}
                  onPress={handleCellPress}
                />
              );
            })}
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  ScoreBoardContainer: {
    flexDirection: "row",
    width: "100%",
  },
  Board: {
    width: "95%",
    aspectRatio: 1,
    flexDirection: "column",
    justifyContent: "space-between",
    alignItems: "center",
  },
  SubContainer: {
    width: "50%",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: SIZES.height * 0.02,
  },
  Row: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  PlayerTitle: {
    ...FONTS.h2,
    color: COLORS.secondary,
  },
  PlayerScore: {
    ...FONTS.h2,
    color: COLORS.secondary,
  },
});

export default GameBoard;
