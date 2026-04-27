import { Ionicons } from "@expo/vector-icons";
import { TouchableOpacity, View } from "react-native";
import { theme } from "@/constants/theme";

const GRID_COLORS = [
  "#E8E4FB", "#F9E8E8", "#E8F4FB",
  "#FBF3E8", "#E8FBF0", "#F4E8FB",
];

export function ProfileGrid() {
  return (
    <>
      {/* Tab divider */}
      <View
        className="mt-5 flex-row items-center justify-center border-t"
        style={{ borderColor: theme.border }}
      >
        <View
          style={{
            paddingTop: 12,
            borderTopWidth: 2,
            borderColor: theme.text,
            marginTop: -1,
          }}
        >
          <Ionicons name="grid" size={22} color={theme.text} />
        </View>
      </View>

      {/* Grid */}
      <View
        style={{ flexDirection: "row", flexWrap: "wrap", gap: 2, marginTop: 8 }}
      >
        {GRID_COLORS.map((color, i) => (
          <TouchableOpacity
            key={i}
            activeOpacity={0.85}
            style={{
              width: "33.2%",
              aspectRatio: 1,
              backgroundColor: color,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Ionicons name="image-outline" size={28} color="#C7C7CC" />
          </TouchableOpacity>
        ))}
      </View>
    </>
  );
}
