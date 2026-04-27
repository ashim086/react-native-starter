import { BlurView } from "expo-blur";
import { Ionicons } from "@expo/vector-icons";
import { router, usePathname } from "expo-router";
import { Platform, Pressable, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type Tab = {
  href: string;
  match: string;
  icon: keyof typeof Ionicons.glyphMap;
  iconActive: keyof typeof Ionicons.glyphMap;
};

const TABS: Tab[] = [
  { href: "/",          match: "/",         icon: "home-outline",            iconActive: "home" },
  { href: "/explore",   match: "/explore",  icon: "search-outline",          iconActive: "search" },
  { href: "/message",   match: "/message",  icon: "chatbubble-outline",      iconActive: "chatbubble" },
  { href: "/profile",   match: "/profile",  icon: "person-outline",          iconActive: "person" },
];

export function FloatingTabBar() {
  const insets = useSafeAreaInsets();
  const pathname = usePathname();

  const inner = (
    <View className="flex-row items-center justify-around bg-white/70 px-2 py-3">
      {TABS.map((tab) => {
        const isFocused =
          tab.match === "/"
            ? pathname === "/" || pathname === "/index"
            : pathname.startsWith(tab.match);

        return (
          <Pressable
            key={tab.href}
            onPress={() => router.push(tab.href as never)}
            hitSlop={12}
            className="flex-1 items-center justify-center py-1"
          >
            <Ionicons
              name={isFocused ? tab.iconActive : tab.icon}
              size={25}
              color={isFocused ? "#6366f1" : "#94a3b8"}
            />
            {isFocused && (
              <View className="mt-1 h-1 w-1 rounded-full bg-primary" />
            )}
          </Pressable>
        );
      })}
    </View>
  );

  return (
    <View
      style={{ bottom: insets.bottom + 16 }}
      className="absolute left-8 right-8 overflow-hidden rounded-2xl"
      pointerEvents="box-none"
    >
      {Platform.OS === "ios" ? (
        <BlurView
          intensity={70}
          tint="light"
          style={{
            overflow: "hidden",
            borderRadius: 24,
            borderWidth: 1,
            borderColor: "rgba(255,255,255,0.4)",
          }}
        >
          {inner}
        </BlurView>
      ) : (
        <View
          style={{
            borderRadius: 24,
            borderWidth: 1,
            borderColor: "rgba(0,0,0,0.06)",
            elevation: 12,
            backgroundColor: "white",
          }}
        >
          {inner}
        </View>
      )}
    </View>
  );
}
