import colors from "@/constants/colors";
import { fontSize, fontWeight } from "@/constants/fontStyle";
import spacing from "@/constants/spacing";
import { StatusBar, StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  contentContainer: {
    flexGrow: 1,
    alignItems: "flex-start",
    justifyContent: "flex-start",
    paddingTop: StatusBar.currentHeight ?? 0,
    paddingHorizontal: spacing.medium,
    paddingBottom: spacing.medium,
  },
  containerOptions: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: spacing.small,
    marginTop: spacing.large,
    marginBottom: spacing.large,
  },
  header: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: spacing.large,
  },
  title: {
    fontSize: fontSize.heading,
    fontWeight: fontWeight.semibold,
  },
});

export default styles;
