import { Text, View } from "react-native";

export default function Report() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 24, fontWeight: "bold" }}>Report</Text>
      <Text style={{ fontSize: 16, textAlign: "center", marginTop: 10 }}>
        Aqui você pode visualizar seus relatórios!
      </Text>
    </View>
  );
}
