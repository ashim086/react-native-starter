import { Ionicons } from "@expo/vector-icons";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { theme } from "@/constants/theme";

type Highlight = { label: string; icon: string };

type Props = { highlights: Highlight[] };

export function ProfileHighlights({ highlights }: Props) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      className="mt-5"
      contentContainerStyle={{ paddingHorizontal: 20, gap: 16 }}
    >
      {highlights.map((h) => (
        <TouchableOpacity key={h.label} activeOpacity={0.8} className="items-center" style={{ gap: 6 }}>
          <View
            style={{
              width: 62,
              height: 62,
              borderRadius: 31,
              backgroundColor: theme.card,
              alignItems: "center",
              justifyContent: "center",
              borderWidth: 1.5,
              borderColor: theme.border,
              shadowColor: "#000",
              shadowOpacity: 0.05,
              shadowOffset: { width: 0, height: 3 },
              shadowRadius: 8,
              elevation: 3,
            }}
          >
            <Text style={{ fontSize: 26 }}>{h.icon}</Text>
          </View>
          <Text style={{ color: theme.muted, fontSize: 11 }}>{h.label}</Text>
        </TouchableOpacity>
      ))}

      {/* Add new */}
      <View className="items-center" style={{ gap: 6 }}>
        <View
          style={{
            width: 62,
            height: 62,
            borderRadius: 31,
            backgroundColor: theme.cream,
            alignItems: "center",
            justifyContent: "center",
            borderWidth: 1.5,
            borderColor: theme.border,
            borderStyle: "dashed",
          }}
        >
          <Ionicons name="add" size={24} color={theme.muted} />
        </View>
        <Text style={{ color: theme.muted, fontSize: 11 }}>New</Text>
      </View>
    </ScrollView>
  );
}
