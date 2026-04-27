import { Ionicons } from "@expo/vector-icons";
import { theme } from "@/constants/theme";
import { Pressable, Text, TextInput, View } from "react-native";

export function MessageSearchBar() {
  return (
    <View className="px-4 py-2">
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          backgroundColor: theme.border,
          borderRadius: 10,
          paddingHorizontal: 10,
          paddingVertical: 8,
          gap: 8,
        }}
      >
        <Ionicons name="search" size={18} color={theme.muted} />
        <TextInput
          placeholder="Search"
          placeholderTextColor={theme.muted}
          style={{
            flex: 1,
            fontSize: 15,
            color: theme.text,
          }}
        />
      </View>
    </View>
  );
}
