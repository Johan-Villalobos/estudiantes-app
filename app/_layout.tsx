import { Stack } from "expo-router";
import { EstudiantesProvider } from "../context/EstudiantesContext";

export default function RootLayout() {
  return (
    <EstudiantesProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </EstudiantesProvider>
  );
}
