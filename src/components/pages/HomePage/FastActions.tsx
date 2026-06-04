import ButtonIcon from "@/components/ButtonIcon";
import colors from "@/constants/colors";
import { router } from "expo-router";
import {
    FileChartColumn,
    HeartHandshake,
    PlusCircle,
    SquareMinus,
} from "lucide-react-native";
import { ScrollView } from "react-native";
import styles from "./FastActions.styles";

export default function FastActions() {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.containerFastActions}
      contentContainerStyle={styles.containerFastActionsContent}
    >
      <ButtonIcon
        title="Receita Mensal"
        icon={PlusCircle}
        variant="light"
        width={"22%"}
        iconColor={colors.success}
      />
      <ButtonIcon
        title="Despesa Mensal"
        icon={SquareMinus}
        variant="light"
        width={"22%"}
        iconColor={colors.error}
        onPress={() => router.push("/expense/new")}
      />
      <ButtonIcon
        title="Dízimo"
        icon={HeartHandshake}
        variant="light"
        width={"22%"}
        iconColor={colors.secondary}
      />
      <ButtonIcon
        title="Relatórios"
        icon={FileChartColumn}
        variant="light"
        width={"22%"}
        iconColor={colors.info}
      />
    </ScrollView>
  );
}
