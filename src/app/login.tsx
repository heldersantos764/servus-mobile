import { View, Text } from "react-native";

export default function LoginScreen() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 24, fontWeight: "bold" }}>
        Bem Vindo ao Servus
      </Text>
      <Text style={{ fontSize: 16, textAlign: "center", marginTop: 10 }}>
        Página de Login Pública.
      </Text>
      <Text style={{ fontSize: 14, textAlign: "center", marginTop: 20, color: 'gray' }}>
        (Para entrar, altere a variável isAuthenticated para true em src/app/(protected)/_layout.tsx)
      </Text>
    </View>
  );
}