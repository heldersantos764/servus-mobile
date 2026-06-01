import { Text, View } from "react-native";

export default function Festival() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 24, fontWeight: "bold" }}>Festival</Text>
      <Text style={{ fontSize: 16, textAlign: "center", marginTop: 10 }}>
        Aqui você pode visualizar as informações do festival!
      </Text>
    </View>
  );
}
