import { Ionicons } from "@expo/vector-icons";
import { Link, Redirect } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { toDateKey } from "@/lib/streak";
import { useIntakeStore } from "@/stores/intake-store";
import { useSettingsStore } from "@/stores/settings-store";

function getLastDays(count: number, today: Date): Date[] {
  return Array.from({ length: count }, (_, index) => {
    const date = new Date(today);
    date.setDate(date.getDate() - (count - 1 - index));
    return date;
  });
}

export default function Index() {
  const insets = useSafeAreaInsets();
  const onboardingCompleted = useSettingsStore((state) => state.onboardingCompleted);
  const intakes = useIntakeStore((state) => state.intakes);
  const isTakenToday = useIntakeStore((state) => state.isTakenToday());
  const streak = useIntakeStore((state) => state.getStreak());
  const markTakenToday = useIntakeStore((state) => state.markTakenToday);
  const deleteIntake = useIntakeStore((state) => state.deleteIntake);
  const defaultDoseGrams = useSettingsStore((state) => state.defaultDoseGrams);

  if (!onboardingCompleted) {
    return <Redirect href="/onboarding" />;
  }

  const today = new Date();
  const todayKey = toDateKey(today);
  const takenDates = new Set(intakes.map((intake) => intake.date));
  const lastSevenDays = getLastDays(7, today);

  const handleToggleToday = () => {
    if (isTakenToday) {
      deleteIntake(todayKey);
    } else {
      markTakenToday(defaultDoseGrams);
    }
  };

  return (
    <View className="flex-1 bg-white px-6 dark:bg-black" style={{ paddingTop: insets.top + 16 }}>
      <Text className="mb-4 text-2xl font-extrabold text-neutral-900 dark:text-white">
        Creatine Intake
      </Text>
      <View className="items-center rounded-3xl bg-lime-50 py-10 dark:bg-lime-400/10">
        <View className="h-16 w-16 items-center justify-center rounded-full bg-lime-400">
          <Ionicons name="flame" size={32} color="#000000" />
        </View>
        <Text className="mt-4 text-6xl font-extrabold tracking-tight text-neutral-900 dark:text-white">
          {streak}
        </Text>
        <Text className="text-sm font-medium text-neutral-500 dark:text-neutral-400">
          hari berturut-turut
        </Text>
      </View>

      <Pressable
        onPress={handleToggleToday}
        className={`mt-8 flex-row items-center justify-center gap-2 rounded-full py-4 shadow-lg ${
          isTakenToday
            ? "border-2 border-lime-400 bg-black dark:bg-neutral-900"
            : "bg-lime-400"
        }`}
      >
        <Ionicons
          name={isTakenToday ? "checkmark-circle" : "water"}
          size={20}
          color={isTakenToday ? "#A3E635" : "#000000"}
        />
        <Text className={`text-base font-bold ${isTakenToday ? "text-lime-400" : "text-black"}`}>
          {isTakenToday ? "Sudah minum hari ini" : "Tandai sudah minum hari ini"}
        </Text>
      </Pressable>
      {isTakenToday && (
        <Text className="mt-2 text-center text-xs text-neutral-400 dark:text-neutral-500">
          Ketuk lagi untuk membatalkan
        </Text>
      )}

      <View className="mt-8 rounded-2xl bg-neutral-50 p-4 dark:bg-neutral-900">
        <View className="flex-row items-center justify-between">
          <Text className="text-base font-bold text-neutral-900 dark:text-white">
            Minggu ini
          </Text>
          <Link href="/history" asChild>
            <Pressable>
              <Text className="font-semibold text-lime-600 dark:text-lime-400">Riwayat</Text>
            </Pressable>
          </Link>
        </View>

        <View className="mt-4 flex-row justify-between">
          {lastSevenDays.map((date) => {
            const dateKey = toDateKey(date);
            const taken = takenDates.has(dateKey);
            const isToday = dateKey === todayKey;

            return (
              <View key={dateKey} className="items-center">
                <Text className="mb-1 text-xs font-medium text-neutral-400 dark:text-neutral-500">
                  {date.toLocaleDateString("id-ID", { weekday: "short" }).slice(0, 2)}
                </Text>
                <View
                  className={`h-9 w-9 items-center justify-center rounded-full ${
                    taken ? "bg-lime-400" : "bg-neutral-200 dark:bg-neutral-800"
                  } ${isToday ? "border-2 border-neutral-900 dark:border-white" : ""}`}
                >
                  {taken && <Ionicons name="flame" size={16} color="#000000" />}
                </View>
              </View>
            );
          })}
        </View>
      </View>
    </View>
  );
}
