import { Ionicons } from "@expo/vector-icons";
import { Text, View } from "react-native";
import { theme } from "@/constants/theme";

type Stat = { label: string; value: string };

type Props = {
  stats: Stat[];
};

export function ProfileHeader({ stats }: Props) {
  return (
    <View className="flex-row items-center px-5 pt-2">
      {/* Avatar */}
      <View
        style={{
          width: 82,
          height: 82,
          borderRadius: 41,
          padding: 3,
          borderWidth: 2,
          borderColor: theme.primary,
        }}
      >
        <View
          style={{
            flex: 1,
            borderRadius: 38,
            backgroundColor: theme.avatarBg,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Ionicons name="person" size={38} color={theme.primary} />
        </View>
      </View>

      {/* Stats */}
      <View className="flex-1 flex-row justify-around pl-4">
        {stats.map((s) => (
          <View key={s.label} className="items-center">
            <Text style={{ color: theme.text, fontSize: 18, fontWeight: "700" }}>{s.value}</Text>
            <Text style={{ color: theme.muted, fontSize: 12, marginTop: 2 }}>{s.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}
