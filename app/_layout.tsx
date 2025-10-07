import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import { useEffect } from "react";

export default function RootLayout() {
  const [loading, error] = useFonts({
    FoundersBold: require("../assets/fonts/Coiny-Regular.ttf"),
    FoundersRegular: require("../assets/fonts/Coiny-Regular.ttf"),
  });

  const CheckAsyncStorage = async (): Promise<boolean> => {
    try {
      const value = await AsyncStorage.getItem("Selected-Options");
      if (value !== null) {
        return true;
      } else {
        return false;
      }
    } catch (error) {
      console.error("Error reading AsyncStorage:", error);
      return false;
    }
  };

  useEffect(() => {
    const checkAndSetOptions = async () => {
      const exists = await CheckAsyncStorage();
      if (!exists) {
        await AsyncStorage.setItem(
          "Selected-Options",
          JSON.stringify({ DIFFCULTY: "EASY", MODE: "SOLO", LAYOUT: "3X3" })
        );
      }
    };

    checkAndSetOptions();
  }, []);

  if (!loading) {
    return null;
  }

  if (error) {
    console.error("Error loading fonts", error);
    return null;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="Selection" />
      <Stack.Screen name="Game" />
    </Stack>
  );
}
