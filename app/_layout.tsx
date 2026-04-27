import "@/global.css";
import { FloatingTabBar } from "@/components/FloatingTabBar";
import { queryClient } from "@/lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Stack, usePathname } from "expo-router";
import { View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

const HIDE_TAB_BAR_ON = ["/login", "/message/"];

function RootLayoutNav() {
  const pathname = usePathname();
  const showTabBar = !HIDE_TAB_BAR_ON.some((r) => pathname.startsWith(r));

  return (
    <View style={{ flex: 1 }}>
      <Stack screenOptions={{ headerShown: false }} />
      {showTabBar && <FloatingTabBar />}
    </View>
  );
}

export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <SafeAreaProvider>
        <RootLayoutNav />
      </SafeAreaProvider>
    </QueryClientProvider>
  );
}
