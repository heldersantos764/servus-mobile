const spacing = {
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
  xxxl: 48,

  // alias for common use
  tiny: 4,
  small: 8,
  medium: 16,
  large: 24,
  extraLarge: 32,
  extraExtraLarge: 40,

  // screen
  screenPadding: 20,
  cardPadding: 14,
  cardPaddingLarge: 20,
  cardPaddingExtraLarge: 24,
  inputPadding: 16,
  badgePaddingX: 8,
  badgePaddingY: 6,

  // heights
  statusBarHeight: 62,
  tabBarHeight: 72,
  inputHeight: 48,
  buttonHeight: 52,
  searchBarHeight: 44,
  metricCardHeight: 90,

  // gaps
  sectionGap: 16,
  sectionGapLarge: 20,
  formGap: 16,
  cardGap: 12,
  itemGap: 8,
  inputGap: 6,

  // radii
  radiusPill: 26,
  radiusCard: 16,
  radiusHighlight: 14,
  radiusDefault: 12,
  radiusSmall: 10,
  radiusBadge: 8,
  radiusSearch: 22,
  radiusTab: 30,
  radiusCircle: 22,
} as const;

export default spacing;
