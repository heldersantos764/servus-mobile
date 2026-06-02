import colors from "@/constants/colors";
import { MoveDown, MoveUp } from "lucide-react-native";
import { JSX } from "react";
import { Text, View } from "react-native";
import styles from "./styles";

export default function CardInfo(): JSX.Element {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Saldo Atual</Text>
      <Text style={styles.title}>R$ 12.548,00</Text>
      <View style={styles.variation}>
        <View style={styles.col}>
          <MoveUp size={20} color={colors.background} />
          <Text style={styles.text}>Receitas: R$ 5.000,00</Text>
        </View>
        <View style={styles.col}>
          <MoveDown size={20} color={colors.background} />
          <Text style={styles.text}>Despesas: R$ 5.000,00</Text>
        </View>
      </View>
    </View>
  );
}
