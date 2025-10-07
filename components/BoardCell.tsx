import { CellValue } from "@/components/GameBoard";
import { COLORS, ICONS } from "@/constants";
import React from "react";
import {
  DimensionValue,
  Image,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

interface BoardCellProps {
  rowIndex: number;
  colIndex: number;
  cellValue: CellValue;
  isWinningTile: boolean;
  cellWidth: DimensionValue;
  onPress: (rowIndex: number, colIndex: number) => void;
}

const BoardCell = ({
  rowIndex,
  colIndex,
  cellValue,
  isWinningTile,
  cellWidth,
  onPress,
}: BoardCellProps) => {
  return (
    <TouchableOpacity
      style={[
        { width: cellWidth },
        styles.Cell,
        isWinningTile && { backgroundColor: COLORS.tertiary },
      ]}
      onPress={() => onPress(rowIndex, colIndex)}
      activeOpacity={0.7}
    >
      <Image
        source={
          cellValue === "" ? "" : cellValue === "X" ? ICONS.Cross : ICONS.Circle
        }
        style={styles.Icon}
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  Cell: {
    height: "100%",
    backgroundColor: COLORS.secondary,
    borderRadius: 8,
  },
  Icon: {
    height: "100%",
    width: "100%",
    resizeMode: "contain",
    tintColor: COLORS.primary,
  },
});

export default BoardCell;
