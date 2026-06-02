import CardInfo from "@/components/CardInfo";
import colors from "@/constants/colors";
import { fontSize, fontWeight } from "@/constants/fontStyle";
import spacing from "@/constants/spacing";
import { Bell } from "lucide-react-native";
import { ScrollView, StatusBar, StyleSheet, Text, View } from "react-native";

export default function Home() {
  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      <View style={styles.header}>
        <Text style={styles.title}>Olá, Helder!</Text>
        <Bell size={styles.title.fontSize} color={colors.muted} />
      </View>

      <CardInfo />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  contentContainer: {
    flexGrow: 1,
    alignItems: "flex-start",
    justifyContent: "flex-start",
    paddingTop: (StatusBar.currentHeight ?? 0) + 16,
    paddingHorizontal: spacing.medium,
    paddingBottom: spacing.medium,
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
