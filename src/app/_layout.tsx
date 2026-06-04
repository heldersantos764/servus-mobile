import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  useFonts,
} from "@expo-google-fonts/inter";
import { Slot } from "expo-router";
import { StatusBar, Text, TextInput } from "react-native";

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }

  const TextAny = Text as any;
  const TextInputAny = TextInput as any;

  TextAny.defaultProps = TextAny.defaultProps || {};
  TextAny.defaultProps.style = [
    { fontFamily: "Inter_400Regular" },
    TextAny.defaultProps.style || {},
  ];

  TextInputAny.defaultProps = TextInputAny.defaultProps || {};
  TextInputAny.defaultProps.style = [
    { fontFamily: "Inter_400Regular" },
    TextInputAny.defaultProps.style || {},
  ];

  return (
    <>
      <StatusBar backgroundColor="#fff" barStyle="dark-content" />
      <Slot />
    </>
  );
}
