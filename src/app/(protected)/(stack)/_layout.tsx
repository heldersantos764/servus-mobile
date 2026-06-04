import { Stack } from "expo-router";
import { JSX } from "react";

export default function StackLayout(): JSX.Element {
  return (
    <Stack
      screenOptions={{
        headerShown: true,
        animation: "slide_from_right",
      }}
    >
      <Stack.Screen
        name="expense/index"
        options={{
          title: "Despesas Mensais",
        }}
      />
      <Stack.Screen
        name="expense/new"
        options={{
          title: "Nova Despesa",
        }}
      />
    </Stack>
  );
}
