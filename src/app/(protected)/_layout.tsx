import { Redirect, Slot } from "expo-router";

export default function ProtectedLayout() {
  const isAuthenticated = true; // Simulação de autenticação

  if (!isAuthenticated) {
    // Redireciona usuários não autenticados para a tela de login
    return <Redirect href="/login" />;
  }

  // Se estiver autenticado, permite que as rotas protegidas sejam renderizadas
  return <Slot />;
}
