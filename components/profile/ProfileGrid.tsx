import { Ionicons } from "@expo/vector-icons";
import { styled } from "nativewind";
import { TouchableOpacity, View } from "react-native";
import { theme } from "@/constants/theme";

const StyledIonicons = styled(Ionicons);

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
          className="pt-3 border-t-2 -mt-px"
          style={{ borderColor: theme.text }}
        >
          <StyledIonicons
            name="grid"
            size={22}
            className={`text-[${theme.text}]`}
          />
        </View>
      </View>

      {/* Grid */}
      <View className="flex-row flex-wrap mt-2 -mx-[1px]">
        {GRID_COLORS.map((color, i) => (
          <TouchableOpacity
            key={i}
            activeOpacity={0.85}
            className="w-1/3 p-[1px]"
          >
            <View
              className="aspect-square items-center justify-center"
              style={{ backgroundColor: color }}
            >
              <StyledIonicons
                name="image-outline"
                size={28}
                className="text-[#C7C7CC]"
              />
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </>
  );
}
