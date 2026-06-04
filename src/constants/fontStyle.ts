const fontFamily = {
  primary: "Inter_400Regular",
  primaryMedium: "Inter_500Medium",
  primarySemibold: "Inter_600SemiBold",
  primaryBold: "Inter_700Bold",
  mono: "'JetBrains Mono', 'Fira Code', monospace",
} as const;

const fontWeight = {
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
} as const;

const fontSize = {
  xxs: 10,
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
  xxxl: 28,
  display: 32,
  displayLarge: 36,

  // alias
  tiny: 10,
  small: 12,
  body: 14,
  bodyLarge: 16,
  subtitle: 18,
  title: 20,
  heading: 24,
  headingLarge: 28,

  // specific uses
  tabLabel: 12,
  badgeText: 12,
  metricValue: 24,
  metricLabel: 12,
  inputText: 16,
  buttonText: 16,
  statusBarTitle: 16,
  searchText: 14,
  sectionTitle: 14,
  highlightValue: 28,
  navItem: 14,
} as const;

const typography = { fontFamily, fontWeight, fontSize } as const;

export default typography;
export { fontFamily, fontSize, fontWeight };

