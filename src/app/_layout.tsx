import { Slot } from "expo-router";

export default function RootLayout() {
  // O layout raiz apenas renderiza as rotas filhas.
  // A lógica de proteção ficará no layout do grupo (protected).
  return <Slot />;
}