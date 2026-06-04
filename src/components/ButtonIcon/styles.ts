import colors from "@/constants/colors";
import { fontSize, fontWeight } from "@/constants/fontStyle";
import spacing from "@/constants/spacing";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "space-between",
    borderRadius: spacing.radiusCard,
    padding: spacing.medium,
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
  },
  text: {
    fontSize: fontSize.xs,
    textAlign: "center",
    fontWeight: fontWeight.semibold,
  },
});

export default styles;
