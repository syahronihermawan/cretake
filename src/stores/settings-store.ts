import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export type ThemePreference = "system" | "light" | "dark";
export type LanguagePreference = "system" | "id" | "en";

interface SettingsValues {
  reminderEnabled: boolean;
  reminderTime: string; // "HH:mm"
  defaultDoseGrams: number;
  theme: ThemePreference;
  language: LanguagePreference;
  onboardingCompleted: boolean;
}

const DEFAULT_SETTINGS: SettingsValues = {
  reminderEnabled: false,
  reminderTime: "08:00",
  defaultDoseGrams: 5,
  theme: "system",
  language: "system",
  onboardingCompleted: false,
};

interface SettingsState extends SettingsValues {
  setReminderEnabled: (enabled: boolean) => void;
  setReminderTime: (time: string) => void;
  setDefaultDoseGrams: (grams: number) => void;
  setTheme: (theme: ThemePreference) => void;
  setLanguage: (language: LanguagePreference) => void;
  completeOnboarding: () => void;
  resetToDefaults: () => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      ...DEFAULT_SETTINGS,

      setReminderEnabled: (enabled) => set({ reminderEnabled: enabled }),
      setReminderTime: (time) => set({ reminderTime: time }),
      setDefaultDoseGrams: (grams) => set({ defaultDoseGrams: grams }),
      setTheme: (theme) => set({ theme }),
      setLanguage: (language) => set({ language }),
      completeOnboarding: () => set({ onboardingCompleted: true }),
      resetToDefaults: () => set({ ...DEFAULT_SETTINGS }),
    }),
    {
      name: "settings-storage",
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
