import { theme } from "@/constants/theme";
import { Text, View } from "react-native";

interface ChatBubbleProps {
  message: string;
  isMe: boolean;
  time: string;
  status?: "sent" | "delivered" | "read";
}

export function ChatBubble({ message, isMe, time, status }: ChatBubbleProps) {
  if (isMe) {
    return (
      <View
        style={{
          flexDirection: "row",
          justifyContent: "flex-end",
          paddingHorizontal: 16,
          paddingVertical: 4,
        }}
      >
        <View
          style={{
            backgroundColor: theme.primary,
            borderRadius: 20,
            borderBottomRightRadius: 4,
            maxWidth: "75%",
            paddingHorizontal: 16,
            paddingVertical: 10,
          }}
        >
          <Text style={{ fontSize: 15, color: "white" }}>{message}</Text>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "flex-end",
              marginTop: 4,
              gap: 4,
            }}
          >
            <Text style={{ fontSize: 11, color: "rgba(255,255,255,0.7)" }}>{time}</Text>
            {status === "read" && <Text style={{ fontSize: 11, color: "#64d2ff" }}>✓✓</Text>}
            {status === "delivered" && (
              <Text style={{ fontSize: 11, color: "rgba(255,255,255,0.7)" }}>✓✓</Text>
            )}
            {status === "sent" && (
              <Text style={{ fontSize: 11, color: "rgba(255,255,255,0.7)" }}>✓</Text>
            )}
          </View>
        </View>
      </View>
    );
  }

  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "flex-start",
        paddingHorizontal: 16,
        paddingVertical: 4,
      }}
    >
      <View
        style={{
          backgroundColor: "#e5e5e5",
          borderRadius: 20,
          borderBottomLeftRadius: 4,
          maxWidth: "75%",
          paddingHorizontal: 16,
          paddingVertical: 10,
        }}
      >
        <Text style={{ fontSize: 15, color: theme.text }}>{message}</Text>
        <Text style={{ fontSize: 11, color: theme.muted, marginTop: 4 }}>{time}</Text>
      </View>
    </View>
  );
}
