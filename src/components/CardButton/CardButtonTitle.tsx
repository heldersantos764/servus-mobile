import colors from "@/constants/colors";
import { fontSize } from "@/constants/fontStyle";
import { useContext } from "react";
import { StyleSheet, Text } from "react-native";
import { CardButtonContext } from "./CardButtonContext";

interface CardButtonTitleProps {
  value?: string;
}

export function CardButtonTitle({ value }: CardButtonTitleProps) {
  if (!value) {
    return null;
  }

  const { variant } = useContext(CardButtonContext);
  const color = variant === "dark" ? colors.background : colors.muted;

  return (
    <>
      <Text style={{ ...styles.title, color }}>{value}</Text>
    </>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: fontSize.xs,
  },
});
