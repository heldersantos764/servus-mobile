import {
  Cross,
  FileText,
  HeartHandshake,
  Home,
  Settings,
} from "lucide-react-native";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import colors from "../../constants/colors";

function CustomTabBar({ state, descriptors, navigation }: any) {
  return (
    <View style={styles.container}>
      {state.routes.map((route: any, index: number) => {
        const isFocused = state.index === index;

        const onPress = () => {
          navigation.navigate(route.name);
        };

        const icons: Record<string, any> = {
          index: Home,
          tithe: HeartHandshake,
          festival: Cross,
          report: FileText,
          settings: Settings,
        };

        const Icon = icons[route.name];

        return (
          <TouchableOpacity
            key={route.key}
            style={[styles.tab, isFocused && styles.activeTab]}
            onPress={onPress}
          >
            <Icon size={24} color={isFocused ? colors.secondary : "#A8AFBF"} />

            <Text
              style={[
                styles.label,
                {
                  color: isFocused ? colors.secondary : "#A8AFBF",
                },
              ]}
            >
              {descriptors[route.key].options.title}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: colors.primary,
    height: 80,
    paddingHorizontal: 12,
    paddingBottom: 10,
    paddingTop: 8,
    justifyContent: "space-between",
  },

  tab: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
    paddingVertical: 8,
  },

  activeTab: {
    backgroundColor: "rgba(200,168,78,0.15)",
  },

  label: {
    marginTop: 4,
    fontSize: 12,
    fontWeight: "500",
  },
});

export default CustomTabBar;
