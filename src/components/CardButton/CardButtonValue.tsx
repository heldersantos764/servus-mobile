import colors from "@/constants/colors";
import { fontSize, fontWeight } from "@/constants/fontStyle";
import spacing from "@/constants/spacing";
import { LucideIcon } from "lucide-react-native";
import { useContext } from "react";
import { StyleSheet, Text, View } from "react-native";
import { CardButtonContext } from "./CardButtonContext";

interface CardButtonValueProps {
  value: string;
  icon?: LucideIcon;
  iconColor?: string;
}

export function CardButtonValue({
  value,
  icon: Icon,
  iconColor,
}: CardButtonValueProps) {
  if (!value) {
    return null;
  }
  const { variant } = useContext(CardButtonContext);
  const color = variant === "dark" ? colors.background : colors.primary;
  return (
    <View style={styles.container}>
      <Text style={{ color: color, ...styles.text }}>{value}</Text>
      {Icon && <Icon size={fontSize.xxl} color={iconColor || color} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: spacing.sm,
    gap: spacing.xs,
  },
  text: {
    fontWeight: fontWeight.bold,
    fontSize: fontSize.xl,
  },
});
