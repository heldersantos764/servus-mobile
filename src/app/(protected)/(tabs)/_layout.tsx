import CustomTabBar from "@/components/navigation/CustomTabBar";
import { Tabs } from "expo-router";

export default function LayoutTabs() {
  return (
    <Tabs
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tabs.Screen name="index" options={{ title: "Início" }} />

      <Tabs.Screen name="tithe" options={{ title: "Dízimo" }} />

      <Tabs.Screen name="festival" options={{ title: "Festa" }} />

      <Tabs.Screen name="report" options={{ title: "Relatórios" }} />

      <Tabs.Screen name="settings" options={{ title: "Mais" }} />
    </Tabs>
  );
}
