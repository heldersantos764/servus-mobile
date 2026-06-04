import colors from "@/constants/colors";
import { fontSize } from "@/constants/fontStyle";
import spacing from "@/constants/spacing";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.primary,
    padding: spacing.xl,
    borderRadius: spacing.radiusCard,
    width: "100%",
  },
  title: {
    fontSize: fontSize.displayLarge,
    fontWeight: "bold",
    color: colors.background,
    marginBottom: spacing.small,
  },
  text: {
    fontSize: fontSize.body,
    color: colors.background,
    opacity: 0.8,
  },
  col: {
    flexDirection: "row",
    alignItems: "center",
  },
  variation: {
    flexDirection: "row",
    gap: spacing.large,
  },
});

export default styles;
