import { Text, TouchableOpacity, TouchableOpacityProps } from "react-native";

type ButtonProps = TouchableOpacityProps & {
  label: string;
  variant?: "primary" | "outline";
};

export function Button({ label, variant = "primary", className, ...props }: ButtonProps) {
  const base = "rounded-xl px-5 py-3 items-center justify-center";
  const variants = {
    primary: "bg-primary",
    outline: "border border-primary bg-transparent",
  };
  const textVariants = {
    primary: "text-white font-semibold",
    outline: "text-primary font-semibold",
  };

  return (
    <TouchableOpacity className={`${base} ${variants[variant]} ${className ?? ""}`} {...props}>
      <Text className={textVariants[variant]}>{label}</Text>
    </TouchableOpacity>
  );
}
