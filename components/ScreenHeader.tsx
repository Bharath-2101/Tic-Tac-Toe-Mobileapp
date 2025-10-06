import { COLORS, FONTS } from "@/constants";
import React from "react";
import {
  Image,
  ImageSourcePropType,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

interface ScreenHeaderProps {
  LeftIcon?: ImageSourcePropType;
  LeftIconFunc?: () => void;
  Title?: String;
  RightIcon?: ImageSourcePropType;
  RighIconFunc?: () => void;
}

const ScreenHeader = ({
  LeftIcon,
  LeftIconFunc,
  RighIconFunc,
  Title,
  RightIcon,
}: ScreenHeaderProps) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={LeftIconFunc} style={styles.IconContainer}>
        <Image source={LeftIcon} style={styles.Icon} />
      </TouchableOpacity>
      <View style={styles.TitleContainer}>
        <Text style={styles.TitleText}>{Title}</Text>
      </View>
      <TouchableOpacity style={styles.IconContainer} onPress={RighIconFunc}>
        <Image source={RightIcon} style={styles.Icon} />
      </TouchableOpacity>
    </View>
  );
};

export default ScreenHeader;

const styles = StyleSheet.create({
  container: {
    height: `10%`,
    width: `100%`,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  IconContainer: {
    aspectRatio: 1,
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  Icon: {
    tintColor: COLORS.secondary,
    height: "50%",
    width: "50%",
    resizeMode: "contain",
  },
  TitleContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  TitleText: {
    ...FONTS.h2,
    color: COLORS.secondary,
  },
});
