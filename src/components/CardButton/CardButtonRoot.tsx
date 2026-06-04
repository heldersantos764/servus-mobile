import colors from "@/constants/colors";
import spacing from "@/constants/spacing";
import {
  StyleProp,
  StyleSheet,
  TouchableOpacity,
  ViewStyle,
} from "react-native";
import { CardButtonContext } from "./CardButtonContext";

interface CardButtonRootProps {
  children: React.ReactNode;
  variant?: "dark" | "light";
  width?: number | string;
}

export function CardButtonRoot({
  children,
  variant = "light",
  width,
}: CardButtonRootProps) {
  const color = variant === "dark" ? colors.primary : colors.card;
  const buttonStyle = [
    styles.root,
    {
      backgroundColor: color,
      width: width ?? "100%",
    } as ViewStyle,
  ] as StyleProp<ViewStyle>;

  return (
    <CardButtonContext.Provider value={{ variant: variant }}>
      <TouchableOpacity style={buttonStyle} activeOpacity={0.5}>
        {children}
      </TouchableOpacity>
    </CardButtonContext.Provider>
  );
}

const styles = StyleSheet.create({
  root: {
    padding: spacing.medium,
    borderRadius: spacing.radiusCard,
  },
});
