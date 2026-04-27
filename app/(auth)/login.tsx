import { Text, View } from "react-native";
import { Button } from "@/components/ui/Button";
import { useAuthStore } from "@/lib/store/auth.store";
import { router } from "expo-router";

export default function LoginScreen() {
  const setToken = useAuthStore((s) => s.setToken);

  function handleLogin() {
    setToken("demo-token");
    router.replace("/(tabs)");
  }

  return (
    <View className="flex-1 items-center justify-center gap-6 bg-white px-6">
      <Text className="text-2xl font-bold text-primary">Sign In</Text>
      <Button label="Login" onPress={handleLogin} className="w-full" />
    </View>
  );
}
