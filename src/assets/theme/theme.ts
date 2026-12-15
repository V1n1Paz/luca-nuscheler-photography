
export const colors = {
  neutral: {
    50: "oklch(0.985 0.006 85)",
    100: "oklch(0.973 0.008 85)",
    200: "oklch(0.935 0.015 85)",
    300: "oklch(0.89 0.013 82)",
    500: "oklch(0.52 0.021 70)",
    700: "oklch(0.32 0.03 62)",
    900: "oklch(0.26 0.021 62)",
  },

  sage: {
    400: "oklch(0.68 0.05 140)",
    500: "oklch(0.58 0.055 140)",
    600: "oklch(0.6 0.045 138)",
  },

  terracotta: {
    400: "oklch(0.68 0.09 46)",
    500: "oklch(0.6 0.1 46)",
  },

  sand: {
    300: "oklch(0.86 0.03 82)",
    500: "oklch(0.78 0.035 82)",
  },

  red: {
    500: "oklch(0.52 0.14 32)",
    600: "oklch(0.62 0.14 32)",
  },
} as const;

export const fonts = {
  serif: '"Libre Baskerville", ui-serif, Georgia, serif',
  sans: '"Montserrat", ui-sans-serif, system-ui, sans-serif',
  mono: '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace',
} as const;

export const fontSizes = {
  xs: "0.75rem",
  sm: "0.875rem",
  md: "1rem",
  lg: "1.125rem",
  xl: "1.25rem",
  "2xl": "1.5rem",
  "3xl": "1.875rem",
  "4xl": "2.25rem",
  "5xl": "3rem",
} as const;

export const fontWeights = {
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
} as const;

export const lineHeights = {
  tight: 1.2,
  normal: 1.5,
  relaxed: 1.7,
} as const;

export const letterSpacing = {
  tight: "-0.02em",
  normal: "0",
  wide: "0.04em",
} as const;

export const spacing = {
  0: "0",
  1: "0.25rem",
  2: "0.5rem",
  3: "0.75rem",
  4: "1rem",
  5: "1.25rem",
  6: "1.5rem",
  8: "2rem",
  10: "2.5rem",
  12: "3rem",
  16: "4rem",
  20: "5rem",
  24: "6rem",
  32: "8rem",
} as const;

export const radii = {
  none: "0",
  sm: "0.125rem",
  md: "0.25rem",
  lg: "0.5rem",
  xl: "0.75rem",
  full: "9999px",
} as const;

export const shadows = {
  none: "none",
  sm: "0 1px 2px rgb(0 0 0 / 5%)",
  md: "0 4px 6px rgb(0 0 0 / 8%)",
  lg: "0 10px 20px rgb(0 0 0 / 10%)",
  xl: "0 20px 40px rgb(0 0 0 / 12%)",
} as const;

export const zIndex = {
  base: 0,
  dropdown: 100,
  sticky: 200,
  header: 300,
  overlay: 400,
  modal: 500,
  popover: 600,
  tooltip: 700,
  toast: 800,
} as const;

export const breakpoints = {
  xs: "480px",
  sm: "640px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
  "2xl": "1536px",
} as const;



export const lightThemeTokens = {
  radius: radii.md,

  background: colors.neutral[100],
  foreground: colors.neutral[900],

  card: colors.neutral[50],
  cardForeground: colors.neutral[900],

  popover: colors.neutral[50],
  popoverForeground: colors.neutral[900],

  primary: colors.neutral[700],
  primaryForeground: colors.neutral[100],

  secondary: colors.neutral[200],
  secondaryForeground: colors.neutral[700],

  muted: colors.neutral[200],
  mutedForeground: colors.neutral[500],

  accent: colors.sage[500],
  accentForeground: colors.neutral[100],

  destructive: colors.red[500],
  destructiveForeground: colors.neutral[100],

  border: colors.neutral[300],
  input: colors.neutral[300],
  ring: colors.sage[500],

  sage: colors.sage[600],
  terracotta: colors.terracotta[500],
  sand: colors.sand[300],

  fontSerif: fonts.serif,
  fontSans: fonts.sans,
} as const;

export const darkThemeTokens = {
  radius: radii.md,

  background: "oklch(0.19 0.011 80)",
  foreground: "oklch(0.93 0.011 85)",

  card: "oklch(0.23 0.013 78)",
  cardForeground: "oklch(0.93 0.011 85)",

  popover: "oklch(0.23 0.013 78)",
  popoverForeground: "oklch(0.93 0.011 85)",

  primary: "oklch(0.9 0.014 85)",
  primaryForeground: "oklch(0.21 0.013 78)",

  secondary: "oklch(0.27 0.014 76)",
  secondaryForeground: "oklch(0.93 0.011 85)",

  muted: "oklch(0.27 0.014 76)",
  mutedForeground: "oklch(0.68 0.016 80)",

  accent: "oklch(0.68 0.05 140)",
  accentForeground: "oklch(0.19 0.011 80)",

  destructive: "oklch(0.62 0.14 32)",
  destructiveForeground: "oklch(0.95 0.01 85)",

  border: "oklch(0.93 0.011 85 / 12%)",
  input: "oklch(0.93 0.011 85 / 16%)",
  ring: "oklch(0.68 0.05 140)",

  sage: "oklch(0.7 0.045 138)",
  terracotta: "oklch(0.68 0.09 46)",
  sand: "oklch(0.78 0.035 82)",

  fontSerif: fonts.serif,
  fontSans: fonts.sans,
} as const;



export const componentTokens = {
  control: {
    height: {
      sm: "2rem",
      md: "2.5rem",
      lg: "3rem",
    },
  },

  icon: {
    size: {
      xs: "0.75rem",
      sm: "1rem",
      md: "1.25rem",
      lg: "1.5rem",
      xl: "2rem",
    },
  },

  container: {
    maxWidth: "1280px",
    padding: spacing[6],
  },
} as const;



export const themes = {
  light: lightThemeTokens,
  dark: darkThemeTokens,
} as const;



export type ThemeName = keyof typeof themes;

export type ThemeTokens =
  (typeof themes)[ThemeName];