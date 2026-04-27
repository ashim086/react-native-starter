import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { theme } from "@/constants/theme";
import type { Conversation } from "@/types/message";

type Props = { conversation: Conversation };

export function MessageListItem({ conversation }: Props) {
  return (
    <Pressable
      onPress={() => router.push(`/message/${conversation.id}` as never)}
      style={({ pressed }) => [
        {
          flexDirection: "row",
          alignItems: "center",
          paddingHorizontal: 16,
          paddingVertical: 12,
          backgroundColor: pressed ? theme.border : "transparent",
        },
      ]}
    >
      <View
        style={{
          width: 56,
          height: 56,
          borderRadius: 28,
          backgroundColor: theme.avatarBg,
          alignItems: "center",
          justifyContent: "center",
          marginRight: 12,
        }}
      >
        <Text style={{ fontSize: 20, color: theme.primary, fontWeight: "600" }}>
          {conversation.avatar}
        </Text>
      </View>

      <View style={{ flex: 1, justifyContent: "center" }}>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginBottom: 3,
          }}
        >
          <Text
            style={{
              fontSize: 15,
              fontWeight: "600",
              color: theme.text,
              flex: 1,
            }}
            numberOfLines={1}
          >
            {conversation.username}
          </Text>
          {conversation.verified && (
            <Ionicons
              name="checkmark-circle"
              size={14}
              color={theme.primary}
              style={{ marginLeft: 4 }}
            />
          )}
          <Text
            style={{
              fontSize: 13,
              color: theme.muted,
              marginLeft: "auto",
            }}
          >
            {conversation.time}
          </Text>
        </View>

        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Text
            style={{
              flex: 1,
              fontSize: 14,
              color: theme.muted,
            }}
            numberOfLines={1}
          >
            {conversation.lastMessage}
          </Text>
          {conversation.unread > 0 && (
            <View
              style={{
                backgroundColor: "#ff3b30",
                borderRadius: 10,
                minWidth: 20,
                height: 20,
                alignItems: "center",
                justifyContent: "center",
                paddingHorizontal: 6,
                marginLeft: 8,
              }}
            >
              <Text style={{ fontSize: 12, fontWeight: "600", color: "white" }}>
                {conversation.unread}
              </Text>
            </View>
          )}
        </View>
      </View>
    </Pressable>
  );
}
