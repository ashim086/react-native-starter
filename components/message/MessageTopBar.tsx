import { Ionicons } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";
import { EdgeInsets } from "react-native-safe-area-context";
import { theme } from "@/constants/theme";

type Props = { insets: EdgeInsets };

export function MessageTopBar({ insets }: Props) {
  return (
    <View
      style={{ paddingTop: insets.top + 12, backgroundColor: theme.cream }}
      className="flex-row items-center justify-between px-5 pb-4"
    >
      <Text style={{ color: theme.text, fontSize: 22, fontWeight: "700", letterSpacing: -0.5 }}>
        Messages
      </Text>
      <View className="flex-row gap-4">
        <TouchableOpacity>
          <Ionicons name="search-outline" size={24} color={theme.text} />
        </TouchableOpacity>
        <TouchableOpacity>
          <Ionicons name="create-outline" size={24} color={theme.text} />
        </TouchableOpacity>
      </View>
    </View>
  );
}
