import { View, Text } from "react-native";

export default function Home() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 24, fontWeight: "bold" }}>Dashboard</Text>
      <Text style={{ fontSize: 16, textAlign: "center", marginTop: 10 }}>
        Você está autenticado na área protegida!
      </Text>
    </View>
  );
}