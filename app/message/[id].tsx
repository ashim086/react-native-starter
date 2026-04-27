import { ChatBubble, ChatInput } from "@/components/message";
import { theme } from "@/constants/theme";
import type { Message } from "@/types/message";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const MOCK_MESSAGES: Message[] = [
  { id: "1", text: "Hey! How's the project going?",          sentByMe: false, time: "9:41 AM" },
  { id: "2", text: "Going great! Just finished the UI 🎉",   sentByMe: true,  time: "9:42 AM" },
  { id: "3", text: "That looks amazing! 🔥",                  sentByMe: false, time: "9:43 AM" },
  { id: "4", text: "Thanks! The animations took a while",     sentByMe: true,  time: "9:44 AM" },
  { id: "5", text: "Worth it though, super smooth",           sentByMe: true,  time: "9:44 AM" },
  { id: "6", text: "Can you share the repo?",                 sentByMe: false, time: "9:45 AM" },
  { id: "7", text: "Sure, I'll send it over now",             sentByMe: true,  time: "9:46 AM" },
];

const AVATAR_COLORS = ["#E8E4FB", "#F9E8E8", "#E8F4FB", "#FBF3E8", "#E8FBF0", "#F4E8FB"];

const MOCK_USERS: Record<string, { name: string; avatar: string; online: boolean }> = {
  "1": { name: "Sarah Khan",  avatar: "S", online: true  },
  "2": { name: "Mike Chen",   avatar: "M", online: true  },
  "3": { name: "Emma Wilson", avatar: "E", online: false },
  "4": { name: "Alex Rivera", avatar: "A", online: false },
  "5": { name: "Lisa Park",   avatar: "L", online: false },
  "6": { name: "John Smith",  avatar: "J", online: false },
};

export default function ConversationScreen() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const user = MOCK_USERS[id] ?? { name: "Unknown", avatar: "?", online: false };
  const avatarBg = AVATAR_COLORS[id.charCodeAt(0) % AVATAR_COLORS.length];

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      {/* Top bar */}
      <View
        style={{
          paddingTop: insets.top + 8,
          backgroundColor: theme.cream,
          flexDirection: "row",
          alignItems: "center",
          paddingHorizontal: 12,
          paddingBottom: 12,
          borderBottomWidth: 1,
          borderBottomColor: theme.border,
          gap: 10,
        }}
      >
        <TouchableOpacity onPress={() => router.back()} hitSlop={10}>
          <Ionicons name="chevron-back" size={26} color={theme.text} />
        </TouchableOpacity>

        {/* Avatar */}
        <View style={{ position: "relative" }}>
          <View
            style={{
              width: 38,
              height: 38,
              borderRadius: 19,
              backgroundColor: avatarBg,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Text style={{ fontSize: 16, fontWeight: "600", color: theme.primary }}>
              {user.avatar}
            </Text>
          </View>
          {user.online && (
            <View
              style={{
                position: "absolute",
                bottom: 0,
                right: 0,
                width: 11,
                height: 11,
                borderRadius: 6,
                backgroundColor: "#22c55e",
                borderWidth: 2,
                borderColor: theme.cream,
              }}
            />
          )}
        </View>

        {/* Name + status */}
        <View style={{ flex: 1 }}>
          <Text style={{ color: theme.text, fontSize: 15, fontWeight: "600" }}>{user.name}</Text>
          <Text style={{ color: user.online ? "#22c55e" : theme.muted, fontSize: 12 }}>
            {user.online ? "Active now" : "Offline"}
          </Text>
        </View>

        <TouchableOpacity>
          <Ionicons name="call-outline" size={22} color={theme.text} />
        </TouchableOpacity>
        <TouchableOpacity>
          <Ionicons name="videocam-outline" size={24} color={theme.text} />
        </TouchableOpacity>
      </View>

      {/* Messages */}
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingVertical: 12 }}
        showsVerticalScrollIndicator={false}
      >
        {MOCK_MESSAGES.map((msg) => (
          <ChatBubble
            key={msg.id}
            message={msg.text}
            isMe={msg.sentByMe}
            time={msg.time}
            status={msg.sentByMe ? "read" : undefined}
          />
        ))}
      </ScrollView>

      {/* Input */}
      <View style={{ paddingBottom: insets.bottom + 8 }}>
        <ChatInput onSend={() => {}} />
      </View>
    </View>
  );
}
