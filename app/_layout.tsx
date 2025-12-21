import * as NavigationBar from "expo-navigation-bar";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function RootLayout() {
  useEffect(() => {
   // NavigationBar.setBackgroundColorAsync("transparent");
    NavigationBar.setButtonStyleAsync("dark");
  }, []);
  return (
    <SafeAreaProvider>
      <StatusBar translucent backgroundColor="transparent" style="dark" />
      <Stack screenOptions={{ headerShown: false }} />
    </SafeAreaProvider>
  );
}
