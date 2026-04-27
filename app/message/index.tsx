import { MessageListItem, MessageSearchBar, MessageTopBar } from "@/components/message";
import { theme } from "@/constants/theme";
import type { Conversation } from "@/types/message";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const CONVERSATIONS: Conversation[] = [
  { id: "1", username: "sarah_design", name: "Sarah Khan",    avatar: "S", lastMessage: "That looks amazing! 🔥",       time: "2m",  unread: 3, verified: true,  online: true  },
  { id: "2", username: "mike_dev",     name: "Mike Chen",     avatar: "M", lastMessage: "Did you see the new update?",  time: "1h",  unread: 0, verified: false, online: true  },
  { id: "3", username: "emma_ui",      name: "Emma Wilson",   avatar: "E", lastMessage: "Thanks for the feedback!",     time: "3h",  unread: 0, verified: true,  online: false },
  { id: "4", username: "alex_photo",   name: "Alex Rivera",   avatar: "A", lastMessage: "Check out this shot 📸",       time: "5h",  unread: 1, verified: false, online: false },
  { id: "5", username: "lisa_codes",   name: "Lisa Park",     avatar: "L", lastMessage: "The animations are smooth!",   time: "1d",  unread: 0, verified: true,  online: false },
  { id: "6", username: "john_dev",     name: "John Smith",    avatar: "J", lastMessage: "Let's catch up soon",          time: "2d",  unread: 0, verified: false, online: false },
];

export default function MessageScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={{ flex: 1, backgroundColor: theme.cream }}>
      <MessageTopBar insets={insets} />
      <MessageSearchBar />
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}
        showsVerticalScrollIndicator={false}
      >
        {CONVERSATIONS.map((c) => (
          <MessageListItem key={c.id} conversation={c} />
        ))}
      </ScrollView>
    </View>
  );
}
