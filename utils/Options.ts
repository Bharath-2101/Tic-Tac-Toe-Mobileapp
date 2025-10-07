import { IMAGES } from "@/constants";
import { ImageSourcePropType } from "react-native";

type OptionImage = ImageSourcePropType;

interface OptionItem {
  Title: string;
  Image: OptionImage;
}

interface OptionsType {
  Layout: OptionItem[];
  Diffculty: OptionItem[];
  Mode: OptionItem[];
}

const Options: OptionsType = {
  Layout: [
    {
      Title: "3X3",
      Image: IMAGES.ThreeXThree,
    },
    {
      Title: "5X5",
      Image: IMAGES.FiveXFive,
    },
  ],
  Diffculty: [
    {
      Title: "EASY",
      Image: IMAGES.Easy,
    },
    {
      Title: "MEDIUM",
      Image: IMAGES.Medium,
    },
    {
      Title: "HARD",
      Image: IMAGES.Hard,
    },
  ],
  Mode: [
    {
      Title: "SOLO",
      Image: IMAGES.Singleplayer,
    },
    {
      Title: "DUO",
      Image: IMAGES.Multiplayer,
    },
  ],
};

export { OptionItem, Options, OptionsType };
