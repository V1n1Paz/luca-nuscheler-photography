import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import i18n from '../i18n/i18n';

export type Language = 'pt' | 'en';

interface LanguageState {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
}

export const useLanguageStore = create<LanguageState>()(
  persist(
    (set) => ({
      language: 'pt',

      setLanguage: (lang) => {
        i18n.changeLanguage(lang);
        set({ language: lang });
      },

      toggleLanguage: () =>
        set((state) => {
          const next: Language = state.language === 'pt' ? 'en' : 'pt';
          i18n.changeLanguage(next);
          return { language: next };
        }),
    }),
    {
      name: 'language-storage',
      onRehydrateStorage: () => (state) => {
        if (state) {
          i18n.changeLanguage(state.language);
        }
      },
    }
  )
);
