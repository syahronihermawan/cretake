import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { calculateStreak, Intake, toDateKey } from "@/lib/streak";

interface IntakeState {
  intakes: Intake[];
  markTakenToday: (doseGrams: number) => void;
  deleteIntake: (date: string) => void;
  clearAll: () => void;
  isTakenToday: () => boolean;
  getStreak: () => number;
}

export const useIntakeStore = create<IntakeState>()(
  persist(
    (set, get) => ({
      intakes: [],

      markTakenToday: (doseGrams) => {
        if (get().isTakenToday()) return;

        const now = new Date();
        const intake: Intake = {
          date: toDateKey(now),
          doseGrams,
          takenAt: now.getTime(),
        };
        set((state) => ({ intakes: [...state.intakes, intake] }));
      },

      deleteIntake: (date) => {
        set((state) => ({ intakes: state.intakes.filter((intake) => intake.date !== date) }));
      },

      clearAll: () => {
        set({ intakes: [] });
      },

      isTakenToday: () => {
        const today = toDateKey(new Date());
        return get().intakes.some((intake) => intake.date === today);
      },

      getStreak: () => calculateStreak(get().intakes),
    }),
    {
      name: "intake-storage",
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
