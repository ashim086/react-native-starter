import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";
import { theme } from "@/constants/theme";

const cardStyle = {
  backgroundColor: theme.card,
  borderRadius: 10,
  paddingVertical: 8,
  alignItems: "center" as const,
  borderWidth: 1,
  borderColor: theme.border,
  shadowColor: "#000",
  shadowOpacity: 0.04,
  shadowOffset: { width: 0, height: 2 },
  shadowRadius: 6,
  elevation: 2,
};

export function ProfileActions() {
  return (
    <View className="flex-row gap-2 px-5 pt-4">
      <TouchableOpacity style={{ ...cardStyle, flex: 1 }} onPress={() => router.push("/profile/edit")}>
        <Text style={{ color: theme.text, fontSize: 13, fontWeight: "600" }}>Edit Profile</Text>
      </TouchableOpacity>

      <TouchableOpacity style={{ ...cardStyle, flex: 1 }}>
        <Text style={{ color: theme.text, fontSize: 13, fontWeight: "600" }}>Share Profile</Text>
      </TouchableOpacity>

      <TouchableOpacity style={{ ...cardStyle, paddingHorizontal: 12 }}>
        <Ionicons name="person-add-outline" size={16} color={theme.text} />
      </TouchableOpacity>
    </View>
  );
}
