import { Redirect } from "expo-router";

export default function Index() {
  // Redireciona a raiz do app para a área protegida
  return <Redirect href="/(protected)/(tabs)" />;
}