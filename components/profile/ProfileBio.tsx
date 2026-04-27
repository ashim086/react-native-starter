import { Text, View } from "react-native";
import { theme } from "@/constants/theme";

type Props = {
  name: string;
  bio: string;
  website: string;
};

export function ProfileBio({ name, bio, website }: Props) {
  return (
    <View className="px-5 pt-3">
      <Text style={{ color: theme.text, fontSize: 14, fontWeight: "600" }}>{name}</Text>
      <Text style={{ color: theme.muted, fontSize: 13, marginTop: 2, lineHeight: 18 }}>{bio}</Text>
      <Text style={{ color: theme.primary, fontSize: 13, marginTop: 4, fontWeight: "500" }}>
        {website}
      </Text>
    </View>
  );
}
