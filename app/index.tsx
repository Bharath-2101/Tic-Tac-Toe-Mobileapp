import { COLORS, FONTS, ICONS, SIZES } from "@/constants";
import { useRouter } from "expo-router";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Animated, {
  Easing,
  FadeInDown,
  FadeInUp,
  FadeOutUp,
} from "react-native-reanimated";

const BlocksContainerTranslateY = (SIZES.height * 0.8) / 2;

const index = () => {
  const router = useRouter();

  const handleExitingPress = () => {
    router.push("/Selection");
  };

  return (
    <View style={styles.Container}>
      <View style={styles.LogoContainer}>
        <Animated.View
          entering={FadeInUp.duration(700)
            .easing(Easing.inOut(Easing.quad))
            .withInitialValues({
              opacity: 0,
              transform: [{ translateY: -BlocksContainerTranslateY }],
            })}
          exiting={FadeOutUp.duration(700)
            .easing(Easing.inOut(Easing.quad))
            .withInitialValues({
              opacity: 0,
              transform: [{ translateY: -BlocksContainerTranslateY }],
            })}
          style={styles.BlocksContainer}
        >
          <Image source={ICONS.Cross} style={styles.Icon} />
        </Animated.View>
        <Animated.View
          entering={FadeInUp.duration(700)
            .easing(Easing.inOut(Easing.quad))
            .withInitialValues({
              opacity: 0,
              transform: [{ translateY: -BlocksContainerTranslateY }],
            })
            .delay(300)}
          style={styles.BlocksContainer}
        >
          <Image source={ICONS.Circle} style={styles.Icon} />
        </Animated.View>
        <View style={styles.TitleContainer}>
          <View style={styles.Titles}>
            <Animated.Text
              entering={FadeInDown.delay(700)
                .easing(Easing.inOut(Easing.quad))
                .duration(400)
                .withInitialValues({
                  transform: [{ translateY: 100 }],
                })}
              style={styles.TitlePart}
            >
              TIC
            </Animated.Text>
            <Animated.Text
              entering={FadeInDown.delay(900)
                .easing(Easing.inOut(Easing.quad))
                .duration(400)
                .withInitialValues({ transform: [{ translateY: 100 }] })}
              style={styles.TitlePart}
            >
              TAC
            </Animated.Text>
            <Animated.Text
              entering={FadeInDown.delay(1100)
                .easing(Easing.inOut(Easing.quad))
                .duration(400)
                .withInitialValues({ transform: [{ translateY: 100 }] })}
              style={styles.TitlePart}
            >
              TOE
            </Animated.Text>
          </View>
        </View>
      </View>
      <View style={styles.PlayButtonContainer}>
        <TouchableOpacity
          style={{
            width: "100%",
            height: "100%",
            justifyContent: "center",
            alignItems: "center",
          }}
          activeOpacity={0.7}
          onPress={() => handleExitingPress()}
        >
          <Animated.View
            entering={FadeInDown.delay(1300)
              .easing(Easing.inOut(Easing.quad))
              .duration(400)
              .withInitialValues({ transform: [{ translateY: 100 }] })}
            style={styles.PlayButton}
          >
            <Text style={styles.PlayText}>Start</Text>
          </Animated.View>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default index;

const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: COLORS.primary,
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },
  LogoContainer: {
    position: "relative",
    height: "80%",
    width: "100%",
    flexDirection: "row",
    justifyContent: "center",
    gap: "2%",
    paddingTop: "45%",
  },
  BlocksContainer: {
    width: "40%",
    aspectRatio: 1,
    backgroundColor: COLORS.secondary,
    borderRadius: 20,
  },
  TitleContainer: {
    position: "absolute",
    bottom: "40%",
    width: "100%",
    height: "20%",
    justifyContent: "center",
    alignItems: "center",
  },
  Titles: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: "3%",
    overflow: "hidden",
  },
  TitlePart: {
    ...FONTS.largeTitle,
    color: COLORS.secondary,
  },
  Icon: {
    height: "100%",
    width: "100%",
    resizeMode: "contain",
    tintColor: COLORS.primary,
  },
  PlayButtonContainer: {
    height: "20%",
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  PlayButton: {
    height: "50%",
    width: "85%",
    backgroundColor: COLORS.secondary,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  PlayText: {
    ...FONTS.h1,
    color: COLORS.primary,
    marginLeft: "-5%",
  },
});
