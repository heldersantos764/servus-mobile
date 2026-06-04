import { useContext } from "react";
import { Text, View } from "react-native";
import { CardButtonContext } from "./CardButtonContext";

interface CardButtonFooterProps {
  children: React.ReactNode;
}

export function CardButtonFooter({ children }: CardButtonFooterProps) {
  if (!children) {
    return null;
  }
  const { variant } = useContext(CardButtonContext);
  return (
    <View>
      <Text>{variant}</Text>
    </View>
  );
}
