import { Slot } from "expo-router";
import { StatusBar } from "react-native";

export default function RootLayout() {
  // O layout raiz apenas renderiza as rotas filhas.
  // A lógica de proteção ficará no layout do grupo (protected).
  return (
    <>
      <StatusBar backgroundColor="#fff" barStyle="dark-content" />
      <Slot />
    </>
  );
}
