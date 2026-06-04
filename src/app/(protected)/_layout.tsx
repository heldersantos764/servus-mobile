import { Redirect, Stack } from "expo-router";

export default function ProtectedLayout() {
  const isAuthenticated = true; // Simulação de autenticação

  if (!isAuthenticated) {
    // Redireciona usuários não autenticados para a tela de login
    return <Redirect href="/login" />;
  }

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: "slide_from_right",
      }}
    >
      {/* O grupo de Tabs é tratado como UMA ÚNICA TELA dentro desse Stack */}
      <Stack.Screen name="(tabs)" />

      {/* O grupo da Stack de Despesas é tratado como OUTRA TELA dentro desse Stack */}
      <Stack.Screen name="(stack)" />
    </Stack>
  );
}
