import CardInfo from "@/components/CardInfo";
import colors from "@/constants/colors";
import { fontSize, fontWeight } from "@/constants/fontStyle";
import { Bell } from "lucide-react-native";
import { ScrollView, Text, View } from "react-native";
import FastActions from "./FastActions";
import QuickCards from "./QuickCards";
import styles from "./styles";

export default function HomePage() {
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

      <QuickCards />

      <Text style={{ fontSize: fontSize.body, fontWeight: fontWeight.medium }}>
        Ações Rápidas
      </Text>

      <FastActions />
    </ScrollView>
  );
}
