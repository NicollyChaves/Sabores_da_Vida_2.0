import { Stack } from "expo-router";

export default function RootLayout() {
   return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" options={{ title: "Index" }} />
      <Stack.Screen name="login" options={{ title: "Login" }} />
      <Stack.Screen name="cadastro" options={{ title: "Criar Conta" }} />
      <Stack.Screen name="dashboard" options={{ title: "Dashboard" }} />
    </Stack>
  );
}
