import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  themes,
  lightThemeTokens,
  type ThemeName,
  spacing,
  fonts,
  fontSizes,
  fontWeights,
  lineHeights,
  letterSpacing,
  radii,
  shadows,
  zIndex,
  breakpoints,
  componentTokens,
  colors,
} from '../../assets/theme/theme';

export type FullTheme = {
  [K in keyof typeof lightThemeTokens]: string;
} & {
  spacing: typeof spacing;
  fonts: typeof fonts;
  fontSizes: typeof fontSizes;
  fontWeights: typeof fontWeights;
  lineHeights: typeof lineHeights;
  letterSpacing: typeof letterSpacing;
  radii: typeof radii;
  shadows: typeof shadows;
  zIndex: typeof zIndex;
  breakpoints: typeof breakpoints;
  baseColors: typeof colors;
  components: typeof componentTokens;
};

interface ThemeState {
  themeName: ThemeName;
  theme: FullTheme;
  toggleTheme: () => void;
  setTheme: (name: ThemeName) => void;
}

const buildFullTheme = (name: ThemeName): FullTheme => ({
  ...themes[name],
  spacing,
  fonts,
  fontSizes,
  fontWeights,
  lineHeights,
  letterSpacing,
  radii,
  shadows,
  zIndex,
  breakpoints,
  baseColors: colors,
  components: componentTokens,
});

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      themeName: 'light',
      theme: buildFullTheme('light'),
      
      toggleTheme: () => set((state) => {
        const nextThemeName = state.themeName === 'light' ? 'dark' : 'light';
        return {
          themeName: nextThemeName,
          theme: buildFullTheme(nextThemeName),
        };
      }),

      setTheme: (name) => set({
        themeName: name,
        theme: buildFullTheme(name),
      }),
    }),
    {
      name: 'theme-storage',
      partialize: (state) => ({ themeName: state.themeName }), 
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.theme = buildFullTheme(state.themeName);
        }
      },
    }
  )
);