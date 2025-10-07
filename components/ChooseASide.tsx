import { COLORS, FONTS, ICONS, SIZES } from "@/constants";
import React from "react";
import {
  Image,
  ImageSourcePropType,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from "react-native-reanimated";

type ValueProps = "" | "X" | "O";

interface ClicksProps {
  Value: ValueProps;
  Icon: ImageSourcePropType;
}

interface ChooseASideProps {
  setFirstTurn: React.Dispatch<React.SetStateAction<ValueProps>>;
}

const ChooseASide = ({ setFirstTurn }: ChooseASideProps) => {
  const translateX = useSharedValue(0);
  const opacity = useSharedValue(0.6);

  const CSAContainerAnimatedStyles = useAnimatedStyle(() => ({
    transform: [
      {
        translateX: translateX.value,
      },
    ],
  }));

  const OverLayAnimatedStyles = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  const Clicks: ClicksProps[] = [
    {
      Value: "X",
      Icon: ICONS.Cross,
    },
    {
      Value: "O",
      Icon: ICONS.Circle,
    },
  ];

  const handleSidePress = (Value: ValueProps): void => {
    translateX.value = withTiming(-SIZES.width * 1.2, {
      duration: 700,
      easing: Easing.bezier(0.87, 0, 0.13, 1),
    });

    opacity.value = withDelay(
      300,
      withTiming(0, {
        duration: 700,
        easing: Easing.bezier(0.87, 0, 0.13, 1),
      })
    );

    setTimeout(() => {
      setFirstTurn(Value);
    }, 1200);
  };

  return (
    <View style={styles.Container}>
      <Animated.View style={[styles.OverLay, OverLayAnimatedStyles]} />
      <Animated.View style={[styles.CSAContainer, CSAContainerAnimatedStyles]}>
        <Text style={styles.CSATitle}>Choose A Side</Text>
        {Clicks.map((Click, index) => (
          <TouchableOpacity
            key={`Click-${index}`}
            style={styles.SideContainer}
            onPress={() => handleSidePress(Click.Value)}
          >
            <Image
              source={Click.Icon}
              style={{
                height: "100%",
                width: "100%",
                resizeMode: "contain",
                tintColor: COLORS.primary,
              }}
            />
          </TouchableOpacity>
        ))}
      </Animated.View>
    </View>
  );
};

export default ChooseASide;

const styles = StyleSheet.create({
  Container: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  OverLay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: COLORS.black,
  },
  CSAContainer: {
    width: "90%",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.primary,
    paddingVertical: "8%",
    gap: "5%",
    borderRadius: 12,
  },
  CSATitle: {
    ...FONTS.h1,
    color: COLORS.secondary,
  },
  SideContainer: {
    width: "70%",
    aspectRatio: 1,
    backgroundColor: COLORS.secondary,
    borderRadius: 8,
  },
});
