import {
  ProfileActions,
  ProfileBio,
  ProfileGrid,
  ProfileHeader,
  ProfileHighlights,
  ProfileTopBar,
} from "@/components/profile";
import { theme } from "@/constants/theme";
import { ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const USER = {
  username: "ashim.dev",
  name: "Ashim Magar",
  bio: "UI/UX · React Native Developer ✦\nBuilding beautiful things 🚀",
  website: "ashim.dev",
  stats: [
    { label: "Posts", value: "128" },
    { label: "Followers", value: "24.6K" },
    { label: "Following", value: "312" },
  ],
  highlights: [
    { label: "Travel", icon: "✈️" },
    { label: "Food", icon: "🍜" },
    { label: "Design", icon: "🎨" },
    { label: "Music", icon: "🎵" },
  ],
};

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={{ backgroundColor: theme.cream }}
      contentContainerStyle={{ paddingBottom: insets.bottom + 100 }}
      showsVerticalScrollIndicator={false}
    >
      <ProfileTopBar username={USER.username} />
      <ProfileHeader stats={USER.stats} />
      <ProfileBio name={USER.name} bio={USER.bio} website={USER.website} />
      <ProfileActions />
      <ProfileHighlights highlights={USER.highlights} />
      <ProfileGrid />
    </ScrollView>
  );
}
