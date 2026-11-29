import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="cadastro" />
      <Stack.Screen name="esqueci-senha" />
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="produto/[id]" />
      <Stack.Screen name="editar/[id]" />
      <Stack.Screen name="destacar/[id]" />
      <Stack.Screen name="mensagem/[id]" />
      <Stack.Screen name="lojas" />
      <Stack.Screen name="favoritos" />
      <Stack.Screen name="vendedor/[id]" />
      <Stack.Screen name="configuracoes/index" />
      <Stack.Screen name="configuracoes/dados" />
      <Stack.Screen name="configuracoes/verificacao" />
    </Stack>
  );
}