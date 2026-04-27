import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { theme } from "@/constants/theme";

const FIELDS = [
  { label: "Name", placeholder: "Ashim Magar", key: "name" },
  { label: "Username", placeholder: "ashim.dev", key: "username" },
  { label: "Bio", placeholder: "Tell your story...", key: "bio" },
  { label: "Website", placeholder: "https://ashim.dev", key: "website" },
];

export default function EditProfileScreen() {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={{ backgroundColor: theme.cream }}
      contentContainerStyle={{ paddingBottom: insets.bottom + 40 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Top bar */}
      <View
        style={{ paddingTop: insets.top + 12 }}
        className="flex-row items-center justify-between px-5 pb-4"
      >
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={26} color={theme.text} />
        </TouchableOpacity>
        <Text style={{ color: theme.text, fontSize: 17, fontWeight: "600" }}>Edit Profile</Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={{ color: theme.primary, fontSize: 15, fontWeight: "600" }}>Done</Text>
        </TouchableOpacity>
      </View>

      {/* Avatar */}
      <View className="items-center py-6">
        <View
          style={{
            width: 90,
            height: 90,
            borderRadius: 45,
            padding: 3,
            borderWidth: 2,
            borderColor: theme.primary,
          }}
        >
          <View
            style={{
              flex: 1,
              borderRadius: 42,
              backgroundColor: theme.avatarBg,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Ionicons name="person" size={42} color={theme.primary} />
          </View>
        </View>
        <TouchableOpacity className="mt-3">
          <Text style={{ color: theme.primary, fontSize: 14, fontWeight: "500" }}>
            Change photo
          </Text>
        </TouchableOpacity>
      </View>

      {/* Fields */}
      <View className="px-5" style={{ gap: 12 }}>
        {FIELDS.map((f) => (
          <View key={f.key}>
            <Text
              style={{ color: theme.muted, fontSize: 11, fontWeight: "500", marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.6 }}
            >
              {f.label}
            </Text>
            <TextInput
              placeholder={f.placeholder}
              placeholderTextColor={theme.muted}
              style={{
                backgroundColor: theme.card,
                borderRadius: 12,
                paddingHorizontal: 14,
                paddingVertical: 12,
                fontSize: 14,
                color: theme.text,
                borderWidth: 1,
                borderColor: theme.border,
              }}
            />
          </View>
        ))}
      </View>
    </ScrollView>
  );
}
