import { COLORS, FONTS } from "@/constants";
import { OptionItem } from "@/utils/Options";
import React, { useCallback } from "react";
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";

interface SelectedOptionsProps {
  LAYOUT: "3X3" | "5X5";
  DIFFCULTY: "EASY" | "MEDIUM" | "HARD";
  MODE: "SOLO" | "DUO";
}

interface CardContainerProps {
  style?: ViewStyle;
  Options: OptionItem[];
  changeOptionType: "DIFFCULTY" | "MODE" | "LAYOUT";
  selectedOptions: SelectedOptionsProps;
  setSelectedOptions: React.Dispatch<
    React.SetStateAction<SelectedOptionsProps>
  >;
}

const CardContainer = ({
  style,
  Options,
  changeOptionType,
  setSelectedOptions,
  selectedOptions,
}: CardContainerProps) => {
  const hello = "";

  const handlePress = useCallback(
    (option: OptionItem): void => {
      setSelectedOptions((prev) => ({
        ...prev,
        [changeOptionType]: option.Title,
      }));
    },
    [changeOptionType, setSelectedOptions]
  );

  return (
    <View style={[style]}>
      {Options.map((option, index) => (
        <TouchableOpacity
          style={styles.Card}
          key={`CardCon-${index}`}
          onPress={() => handlePress(option)}
        >
          <View style={styles.CardHeader}>
            <Text style={styles.CardHeaderTitle}>{option.Title}</Text>
            <View style={styles.RadioButton}>
              {selectedOptions[changeOptionType] === option.Title && (
                <View style={styles.RadioButtonSelected} />
              )}
            </View>
          </View>
          <View style={styles.CardImgCon}>
            <Image source={option.Image} style={styles.CardImage} />
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default CardContainer;

const styles = StyleSheet.create({
  Card: {
    height: "90%",
    width: "30%",
    backgroundColor: COLORS.secondary,
    borderRadius: 8,
    padding: "2.5%",
  },
  CardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  CardHeaderTitle: { ...FONTS.body4, color: COLORS.primary },
  RadioButton: {
    width: "22%",
    borderRadius: 1000,
    aspectRatio: 1,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
  },
  RadioButtonSelected: {
    height: "55%",
    width: "55%",
    backgroundColor: COLORS.secondary,
    borderRadius: 1000,
  },
  CardImgCon: { flex: 1, width: "100%" },
  CardImage: {
    width: "100%",
    height: "100%",
    resizeMode: "contain",
  },
});
