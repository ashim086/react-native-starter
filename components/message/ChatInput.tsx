import { Ionicons } from "@expo/vector-icons";
import { theme } from "@/constants/theme";
import { Pressable, TextInput, View } from "react-native";

interface ChatInputProps {
  onSend: (message: string) => void;
}

export function ChatInput({ onSend }: ChatInputProps) {
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderTopWidth: 1,
        borderTopColor: theme.border,
        backgroundColor: "white",
        gap: 8,
      }}
    >
      <Pressable>
        <View
          style={{
            width: 36,
            height: 36,
            borderRadius: 18,
            backgroundColor: theme.primary,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Ionicons name="add" size={22} color="white" />
        </View>
      </Pressable>

      <TextInput
        placeholder="Message..."
        placeholderTextColor={theme.muted}
        style={{
          flex: 1,
          backgroundColor: theme.border,
          borderRadius: 20,
          paddingHorizontal: 16,
          paddingVertical: 10,
          fontSize: 15,
          color: theme.text,
        }}
      />

      <Pressable>
        <Ionicons name="heart" size={24} color={theme.primary} />
      </Pressable>
    </View>
  );
}
