import AsyncStorage from "@react-native-async-storage/async-storage";
import { create, type StoreApi } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { calculateStreak, Intake, toDateKey } from "@/lib/streak";

function addEntry(
  set: StoreApi<IntakeState>["setState"],
  get: StoreApi<IntakeState>["getState"],
  date: string,
  doseGrams: number,
  baseTakenAt: number,
) {
  const existingTakenAts = new Set(get().intakes.map((intake) => intake.takenAt));
  let takenAt = baseTakenAt;
  while (existingTakenAts.has(takenAt)) {
    takenAt += 1;
  }

  const intake: Intake = { date, doseGrams, takenAt };
  set((state) => ({ intakes: [...state.intakes, intake] }));
}

interface IntakeState {
  intakes: Intake[];
  addDose: (doseGrams: number) => void;
  addDoseForDate: (date: string, doseGrams: number) => void;
  updateDose: (takenAt: number, doseGrams: number) => void;
  deleteIntake: (date: string) => void;
  deleteByTakenAt: (takenAt: number) => void;
  clearAll: () => void;
  replaceAll: (intakes: Intake[]) => void;
  isTakenToday: () => boolean;
  getStreak: () => number;
}

export const useIntakeStore = create<IntakeState>()(
  persist(
    (set, get) => ({
      intakes: [],

      addDose: (doseGrams) => {
        const now = new Date();
        addEntry(set, get, toDateKey(now), doseGrams, now.getTime());
      },

      addDoseForDate: (date, doseGrams) => {
        addEntry(set, get, date, doseGrams, new Date(`${date}T12:00:00`).getTime());
      },

      updateDose: (takenAt, doseGrams) => {
        set((state) => ({
          intakes: state.intakes.map((intake) =>
            intake.takenAt === takenAt ? { ...intake, doseGrams } : intake,
          ),
        }));
      },

      deleteIntake: (date) => {
        set((state) => ({ intakes: state.intakes.filter((intake) => intake.date !== date) }));
      },

      deleteByTakenAt: (takenAt) => {
        set((state) => ({ intakes: state.intakes.filter((intake) => intake.takenAt !== takenAt) }));
      },

      clearAll: () => {
        set({ intakes: [] });
      },

      replaceAll: (intakes) => {
        set({ intakes });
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
