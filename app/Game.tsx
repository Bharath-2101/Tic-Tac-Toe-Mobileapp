import ChooseASide from "@/components/ChooseASide";
import GameBoard from "@/components/GameBoard";
import ScreenHeader from "@/components/ScreenHeader";
import { COLORS, FONTS, ICONS, SIZES } from "@/constants";
import useGameBoard from "@/hooks/useGameBoard";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Animated, {
  Easing,
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";

export type FirstTurnValue = "" | "X" | "O";

const AnimatedTouchableOpacity =
  Animated.createAnimatedComponent(TouchableOpacity);

const Game = () => {
  const [firstTurn, setFirstTurn] = useState<FirstTurnValue>("");
  const [gameStatus, setGameStatus] = useState<string>("");
  const [stopGame, setStopGame] = useState<boolean>(false);
  const { DIFFCULTY, MODE, LAYOUT } = useLocalSearchParams();
  const router = useRouter();

  const GameBoardParams = {
    DIFFCULTY,
    MODE,
    LAYOUT,
    firstTurn,
    stopGame,
    setStopGame,
    setGameStatus,
  };

  const {
    board,
    winningNodes,
    xWins,
    oWins,
    rowCount,
    colCount,
    handleCellPress,
    resetGame,
  } = useGameBoard({
    DIFFCULTY,
    MODE,
    LAYOUT,
    firstTurn,
    stopGame,
    setStopGame,
    setGameStatus,
  });

  const progress = useSharedValue(stopGame ? 1 : 0);

  useEffect(() => {
    progress.value = withTiming(stopGame ? 1 : 0, {
      duration: 500,
      easing: Easing.bezier(0.87, 0, 0.13, 1),
    });
  }, [stopGame]);

  const animatedButtonStyle = useAnimatedStyle(() => {
    return {
      backgroundColor: interpolateColor(
        progress.value,
        [0, 1],
        [COLORS.MutedSecondary, COLORS.secondary]
      ),
    };
  });

  const animatedTextStyle = useAnimatedStyle(() => {
    return {
      color: interpolateColor(
        progress.value,
        [0, 1],
        [COLORS.MutedPrimary, COLORS.primary]
      ),
    };
  });

  const handleLeftIconPress = (): void => {
    router.back();
  };

  const handleRightIconPress = (): void => {};

  return (
    <SafeAreaView style={styles.Container}>
      {firstTurn === "" && <ChooseASide setFirstTurn={setFirstTurn} />}
      <ScreenHeader
        LeftIcon={ICONS.ChevronLeft}
        LeftIconFunc={handleLeftIconPress}
        RightIcon={ICONS.Settings}
        RighIconFunc={handleRightIconPress}
        Title={"TIC TAC TOE"}
      />
      <GameBoard
        Style={styles.GameBoard}
        DIFFCULTY={DIFFCULTY}
        MODE={MODE}
        LAYOUT={LAYOUT}
        firstTurn={firstTurn}
        stopGame={stopGame}
        setStopGame={setStopGame}
        setGameStatus={setGameStatus}
        board={board}
        winningNodes={winningNodes}
        xWins={xWins}
        oWins={oWins}
        rowCount={rowCount}
        colCount={colCount}
        handleCellPress={handleCellPress}
      />
      <View style={styles.ResultBoard}>
        <View style={styles.GameStatusContainer}>
          <Text style={{ ...FONTS.body1, color: COLORS.secondary }}>
            {gameStatus}
          </Text>
        </View>
        <View style={styles.ActionButtonsContainer}>
          <AnimatedTouchableOpacity
            disabled={!stopGame}
            style={[styles.ActionButton, animatedButtonStyle]}
            onPress={() => resetGame("AGAIN")}
          >
            <Animated.Text style={[styles.ActionButtonText, animatedTextStyle]}>
              PLAY AGAIN
            </Animated.Text>
          </AnimatedTouchableOpacity>
          <TouchableOpacity
            style={styles.ActionButton}
            onPress={() => resetGame("RESET")}
          >
            <Text style={styles.ActionButtonText}>RESET</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Game;

const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: COLORS.primary,
  },
  GameBoard: {
    width: "100%",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: SIZES.height * 0.03,
    paddingTop: SIZES.height * 0.015,
  },
  ResultBoard: {
    flex: 1,
    width: "100%",
    flexDirection: "column",
  },
  GameStatusContainer: {
    width: "100%",
    height: "50%",
    justifyContent: "center",
    alignItems: "center",
  },

  ActionButtonsContainer: {
    flex: 1,
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
  },
  ActionButton: {
    height: "48%",
    width: "38%",
    backgroundColor: COLORS.secondary,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8,
  },
  ActionButtonText: { ...FONTS.body3, color: COLORS.primary },
});
