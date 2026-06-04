import colors from "@/constants/colors";
import { LucideIcon } from "lucide-react-native";
import { StyleProp, Text, TouchableOpacity, ViewStyle } from "react-native";
import styles from "./styles";

interface ButtonIconProps {
  title: string;
  variant?: string;
  width?: number | string;
  icon: LucideIcon;
  iconColor?: string;
  onPress?: () => void;
}

export default function ButtonIcon({
  title,
  variant = "light",
  width = "100%",
  icon: Icon,
  iconColor = colors.primary,
  onPress,
}: ButtonIconProps) {
  const stylesTouchableOpacity: StyleProp<ViewStyle> = [
    styles.container,
    {
      width: width as any,
      backgroundColor: variant === "dark" ? colors.primary : colors.card,
    } as ViewStyle,
  ];

  return (
    <TouchableOpacity style={stylesTouchableOpacity} activeOpacity={0.5} onPress={onPress}>
      <Icon size={30} color={iconColor} />
      <Text
        style={{
          color: variant === "dark" ? colors.card : colors.primary,
          ...styles.text,
        }}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
}
