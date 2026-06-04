import spacing from "@/constants/spacing";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  containerFastActions: {
    marginTop: spacing.small,
  },
  containerFastActionsContent: {
    flexDirection: "row",
    gap: spacing.sm,
    justifyContent: "center",
    height: 100,
  },
});

export default styles;
