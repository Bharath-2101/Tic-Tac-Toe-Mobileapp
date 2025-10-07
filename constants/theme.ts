import { Dimensions, PixelRatio } from "react-native";

const { width, height } = Dimensions.get("window");

const BASE_WIDTH: number = 360;
const SCREEN_WIDTH: number = width;
const widthScale: number = SCREEN_WIDTH / BASE_WIDTH;

const moderateScale = (size: number, factor: number = 0.5): number => {
  return size + (widthScale * size - size) * factor;
};

const responsiveFontSize = (fontSize: number, factor = 0.5) => {
  const newSize: number = moderateScale(fontSize, factor);
  return Math.round(PixelRatio.roundToNearestPixel(newSize));
};

const COLORS = {
  primary: "#FE4C4C",
  secondary: "#FEC928",
  tertiary: "#496FE8",
  black: "#000000",
  white: "#FFFFFF",
  Gray: "#888888",
  Green: "#00ff00ff",
  Red: "#ff0000ff",
  MutedPrimary: "#FE4C4C67",
  MutedSecondary: "#FEC92867",
};

const SIZES = {
  largeTitle: responsiveFontSize(46),
  h1: responsiveFontSize(34),
  h2: responsiveFontSize(26),
  h3: responsiveFontSize(18),
  h4: responsiveFontSize(14),

  body1: responsiveFontSize(28),
  body2: responsiveFontSize(20),
  body3: responsiveFontSize(16),
  body4: responsiveFontSize(12),

  base: responsiveFontSize(8),
  borderRadius: 24,

  width,
  height,
};

const FONTS = {
  largeTitle: {
    fontFamily: "FoundersBold",
    fontSize: SIZES.largeTitle,
    lineHeight: Math.round(SIZES.largeTitle * 1.2),
  },
  h1: {
    fontFamily: "FoundersBold",
    fontSize: SIZES.h1,
    lineHeight: Math.round(SIZES.h1 * 1.2),
  },
  h2: {
    fontFamily: "FoundersBold",
    fontSize: SIZES.h2,
    lineHeight: Math.round(SIZES.h2 * 1.2),
  },
  h3: {
    fontFamily: "FoundersBold",
    fontSize: SIZES.h3,
    lineHeight: Math.round(SIZES.h3 * 1.2),
  },
  h4: {
    fontFamily: "FoundersBold",
    fontSize: SIZES.h4,
    lineHeight: Math.round(SIZES.h4 * 1.2),
  },

  body1: {
    fontFamily: "FoundersRegular",
    fontSize: SIZES.body1,
    lineHeight: Math.round(SIZES.body1 * 1.2),
  },
  body2: {
    fontFamily: "FoundersRegular",
    fontSize: SIZES.body2,
    lineHeight: Math.round(SIZES.body2 * 1.2),
  },
  body3: {
    fontFamily: "FoundersRegular",
    fontSize: SIZES.body3,
    lineHeight: Math.round(SIZES.body3 * 1.2),
  },
  body4: {
    fontFamily: "FoundersRegular",
    fontSize: SIZES.body4,
    lineHeight: Math.round(SIZES.body4 * 1.4),
  },
};

export { COLORS, FONTS, SIZES };
