import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export type ThemePreference = "system" | "light" | "dark";
export type LanguagePreference = "system" | "id" | "en";
export type WeekStartPreference =
  | "monday"
  | "tuesday"
  | "wednesday"
  | "thursday"
  | "friday"
  | "saturday"
  | "sunday";

interface SettingsValues {
  reminderEnabled: boolean;
  reminderTime: string; // "HH:mm"
  defaultDoseGrams: number;
  theme: ThemePreference;
  language: LanguagePreference;
  weekStartsOn: WeekStartPreference;
  onboardingCompleted: boolean;
}

const DEFAULT_SETTINGS: SettingsValues = {
  reminderEnabled: false,
  reminderTime: "08:00",
  defaultDoseGrams: 5,
  theme: "system",
  language: "system",
  weekStartsOn: "monday",
  onboardingCompleted: false,
};

interface SettingsState extends SettingsValues {
  setReminderEnabled: (enabled: boolean) => void;
  setReminderTime: (time: string) => void;
  setDefaultDoseGrams: (grams: number) => void;
  setTheme: (theme: ThemePreference) => void;
  setLanguage: (language: LanguagePreference) => void;
  setWeekStartsOn: (weekStartsOn: WeekStartPreference) => void;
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
      setWeekStartsOn: (weekStartsOn) => set({ weekStartsOn }),
      completeOnboarding: () => set({ onboardingCompleted: true }),
      resetToDefaults: () => set({ ...DEFAULT_SETTINGS }),
    }),
    {
      name: "settings-storage",
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
