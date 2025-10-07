import CardContainer from "@/components/CardContainer";
import ScreenHeader from "@/components/ScreenHeader";
import { COLORS, FONTS, ICONS } from "@/constants";
import { OptionItem, Options } from "@/utils/Options";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Router, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface cardsConProps {
  Title: string;
  options: OptionItem[];
  changeOptionType: "DIFFCULTY" | "MODE" | "LAYOUT";
}

interface SelectedOptionsProps {
  LAYOUT: "3X3" | "5X5";
  DIFFCULTY: "EASY" | "MEDIUM" | "HARD";
  MODE: "SOLO" | "DUO";
}

const initialSelectedOptions: SelectedOptionsProps = {
  LAYOUT: "3X3",
  DIFFCULTY: "EASY",
  MODE: "SOLO",
};

const getStoredOptions = async (): Promise<SelectedOptionsProps | null> => {
  try {
    const storedOptions = await AsyncStorage.getItem("Selected-Options");
    if (storedOptions !== null) {
      return JSON.parse(storedOptions) as SelectedOptionsProps;
    }
    return null;
  } catch (error) {
    console.error("Error retrieving options:", error);
    return null;
  }
};

const Selection = () => {
  const router: Router = useRouter();
  const [selectedOptions, setSelectedOptions] = useState<SelectedOptionsProps>(
    initialSelectedOptions
  );

  const handlePlayPress = async (): Promise<void> => {
    try {
      await AsyncStorage.setItem(
        "Selected-Options",
        JSON.stringify(selectedOptions)
      );

      const params: Record<string, string> = {
        LAYOUT: selectedOptions.LAYOUT,
        DIFFCULTY: selectedOptions.DIFFCULTY,
        MODE: selectedOptions.MODE,
      };

      router.push({
        pathname: "/Game",
        params,
      });
    } catch (error) {
      console.error("Error saving options:", error);
    }
  };

  useEffect(() => {
    const loadStoredOptions = async () => {
      const options = await getStoredOptions();
      if (options) {
        setSelectedOptions(options);
      }
    };

    loadStoredOptions();
  }, []);

  const cardsCon: cardsConProps[] = [
    {
      Title: "Board Layout",
      options: Options.Layout,
      changeOptionType: "LAYOUT",
    },
    {
      Title: "Diffculty",
      options: Options.Diffculty,
      changeOptionType: "DIFFCULTY",
    },
    {
      Title: "Mode",
      options: Options.Mode,
      changeOptionType: "MODE",
    },
  ];

  const handleLeftIconPress = (): void => {
    router.back();
  };

  return (
    <SafeAreaView style={styles.Container}>
      <ScreenHeader
        LeftIcon={ICONS.ChevronLeft}
        Title="OPTIONS"
        LeftIconFunc={handleLeftIconPress}
      />
      <View style={styles.OptionsContainer}>
        {cardsCon.map((Object, index) => (
          <View key={`CardCon-${index}`} style={styles.CardMainContainer}>
            <Text style={styles.CardMainConTitle}>{Object.Title}</Text>
            <CardContainer
              style={styles.CardContainer}
              Options={Object.options}
              changeOptionType={Object.changeOptionType}
              selectedOptions={selectedOptions}
              setSelectedOptions={setSelectedOptions}
            />
          </View>
        ))}
      </View>
      <View style={styles.PlayButtonContainer}>
        <TouchableOpacity
          style={styles.PlayButtonWrapper}
          onPress={() => handlePlayPress()}
        >
          <Text style={styles.PlayButtonText}>PLAY</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default Selection;

const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: COLORS.primary,
    flexDirection: "column",
  },
  OptionsContainer: {
    flex: 1,
    width: "100%",
    flexDirection: "column",
  },
  CardMainContainer: {
    flex: 1,
    width: "100%",
    flexDirection: "column",
  },
  CardMainConTitle: {
    ...FONTS.h3,
    marginLeft: "5%",
    color: COLORS.secondary,
    width: "100%",
  },
  CardContainer: {
    flex: 1,
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
  },

  PlayButtonContainer: {
    height: "10%",
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  PlayButtonWrapper: {
    height: "65%",
    width: "45%",
    backgroundColor: COLORS.secondary,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8,
  },
  PlayButtonText: { ...FONTS.h2, color: COLORS.primary },
});
