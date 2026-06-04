import { CardButton } from "@/components/CardButton";
import colors from "@/constants/colors";
import {
    Heart,
    MoveUpRight,
    TrendingDown,
    TrendingUp,
} from "lucide-react-native";
import { View } from "react-native";
import styles from "./QuickCards.styles";

export default function QuickCards() {
  return (
    <View style={styles.container}>
      <CardButton.Root width={"48%"}>
        <CardButton.Title value="Receitas do mês" />
        <CardButton.Value
          value="R$ 12.000"
          icon={TrendingUp}
          iconColor={colors.success}
        />
      </CardButton.Root>
      <CardButton.Root width={"48%"}>
        <CardButton.Title value="Despesas do mês" />
        <CardButton.Value
          value="R$ 750"
          icon={TrendingDown}
          iconColor={colors.error}
        />
      </CardButton.Root>
      <CardButton.Root width={"48%"}>
        <CardButton.Title value="Dízimos recebidos" />
        <CardButton.Value
          value="R$ 625"
          icon={Heart}
          iconColor={colors.success}
        />
      </CardButton.Root>
      <CardButton.Root width={"48%"}>
        <CardButton.Title value="A repassar" />
        <CardButton.Value
          value="R$ 1.000"
          icon={MoveUpRight}
          iconColor={colors.success}
        />
      </CardButton.Root>
    </View>
  );
}
