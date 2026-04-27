import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { theme } from "@/constants/theme";

type Props = { username: string };

export function ProfileTopBar({ username }: Props) {
  const insets = useSafeAreaInsets();
  return (
    <View
      style={{ paddingTop: insets.top + 12, backgroundColor: theme.cream }}
      className="flex-row items-center justify-between px-5 pb-3"
    >
      <Text style={{ color: theme.text, fontSize: 22, fontWeight: "700", letterSpacing: -0.5 }}>
        {username}
      </Text>
      <View className="flex-row gap-4">
        <TouchableOpacity onPress={() => router.push("/profile/edit")}>
          <Ionicons name="add-circle-outline" size={26} color={theme.text} />
        </TouchableOpacity>
        <TouchableOpacity>
          <Ionicons name="menu-outline" size={26} color={theme.text} />
        </TouchableOpacity>
      </View>
    </View>
  );
}
