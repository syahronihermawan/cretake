import { Ionicons } from "@expo/vector-icons";
import { Link, Redirect } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useTranslation } from "@/hooks/use-translation";
import { getWeekDays } from "@/lib/date";
import { LOCALE_TAG } from "@/lib/i18n";
import { getLongestStreak, getWeeklyAdherence } from "@/lib/stats";
import { toDateKey } from "@/lib/streak";
import { useIntakeStore } from "@/stores/intake-store";
import { useSettingsStore } from "@/stores/settings-store";

const MS_PER_DAY = 24 * 60 * 60 * 1000;
const BACKFILL_WINDOW_DAYS = 2;
const TEASER_WEEKS_SHOWN = 4;

export default function Index() {
  const insets = useSafeAreaInsets();
  const { language, t } = useTranslation();
  const onboardingCompleted = useSettingsStore((state) => state.onboardingCompleted);
  const intakes = useIntakeStore((state) => state.intakes);
  const streak = useIntakeStore((state) => state.getStreak());
  const addDose = useIntakeStore((state) => state.addDose);
  const deleteByTakenAt = useIntakeStore((state) => state.deleteByTakenAt);
  const addDoseForDate = useIntakeStore((state) => state.addDoseForDate);
  const defaultDoseGrams = useSettingsStore((state) => state.defaultDoseGrams);
  const weekStartsOn = useSettingsStore((state) => state.weekStartsOn);

  if (!onboardingCompleted) {
    return <Redirect href="/onboarding" />;
  }

  const today = new Date();
  const todayMidnight = new Date(today);
  todayMidnight.setHours(0, 0, 0, 0);
  const todayKey = toDateKey(today);
  const takenDates = new Set(intakes.map((intake) => intake.date));
  const weekDays = getWeekDays(weekStartsOn, today);
  const longestStreak = getLongestStreak(intakes);
  const recentWeeks = getWeeklyAdherence(intakes, TEASER_WEEKS_SHOWN, weekStartsOn, today);
  const currentWeek = recentWeeks[recentWeeks.length - 1];

  const todayIntakes = intakes.filter((intake) => intake.date === todayKey);
  const todayTotalGrams = todayIntakes.reduce((sum, intake) => sum + intake.doseGrams, 0);
  const todayCount = todayIntakes.length;

  const handleAddDose = () => {
    addDose(defaultDoseGrams);
  };

  const handleUndoLastDose = () => {
    const latest = todayIntakes.reduce(
      (latest, intake) => (intake.takenAt > latest.takenAt ? intake : latest),
      todayIntakes[0],
    );
    if (latest) deleteByTakenAt(latest.takenAt);
  };

  return (
    <ScrollView
      className="flex-1 bg-white px-6 dark:bg-black"
      contentContainerStyle={{ paddingTop: insets.top + 16, paddingBottom: 32 }}
    >
      <Text className="mb-4 text-2xl font-extrabold text-neutral-900 dark:text-white">
        {t("appName")}
      </Text>
      <View className="items-center rounded-3xl bg-lime-50 py-10 dark:bg-lime-400/10">
        <View className="h-16 w-16 items-center justify-center rounded-full bg-lime-400">
          <Ionicons name="flame" size={32} color="#000000" />
        </View>
        <Text className="mt-4 text-6xl font-extrabold tracking-tight text-neutral-900 dark:text-white">
          {streak}
        </Text>
        <Text className="text-sm font-medium text-neutral-500 dark:text-neutral-400">
          {t("home.streakDays")}
        </Text>
      </View>

      <Pressable
        onPress={handleAddDose}
        className="mt-8 flex-row items-center justify-center gap-2 rounded-full bg-lime-400 py-4 shadow-lg"
      >
        <Ionicons name="add-circle" size={20} color="#000000" />
        <Text className="text-base font-bold text-black">{t("home.addDose")}</Text>
      </Pressable>

      <Text className="mt-2 text-center text-sm font-semibold text-neutral-600 dark:text-neutral-300">
        {todayCount > 0
          ? t("home.todaySummary", { grams: todayTotalGrams, count: todayCount })
          : t("home.noDoseToday")}
      </Text>
      {todayCount > 0 && (
        <Pressable onPress={handleUndoLastDose} className="mt-1 items-center">
          <Text className="text-xs font-medium text-neutral-400 dark:text-neutral-500">
            {t("home.undoLastDose")}
          </Text>
        </Pressable>
      )}

      <View className="mt-8 rounded-2xl bg-neutral-50 p-4 dark:bg-neutral-900">
        <View className="flex-row items-center justify-between">
          <Text className="text-base font-bold text-neutral-900 dark:text-white">
            {t("home.thisWeek")}
          </Text>
          <Link href="/history" asChild>
            <Pressable>
              <Text className="font-semibold text-lime-600 dark:text-lime-400">
                {t("home.history")}
              </Text>
            </Pressable>
          </Link>
        </View>

        <View className="mt-4 flex-row justify-between">
          {weekDays.map((date) => {
            const dateKey = toDateKey(date);
            const taken = takenDates.has(dateKey);
            const isToday = dateKey === todayKey;
            const isFuture = date.getTime() > todayMidnight.getTime();
            const daysAgo = Math.round((todayMidnight.getTime() - date.getTime()) / MS_PER_DAY);
            const isBackfillable = !isToday && daysAgo > 0 && daysAgo <= BACKFILL_WINDOW_DAYS;

            const dot = (
              <View
                className={`h-9 w-9 items-center justify-center rounded-full ${
                  taken ? "bg-lime-400" : "bg-neutral-200 dark:bg-neutral-800"
                } ${isToday ? "border-2 border-neutral-900 dark:border-white" : ""} ${
                  isFuture ? "opacity-30" : ""
                }`}
              >
                <Text
                  className={`text-xs font-semibold ${
                    taken ? "text-black" : "text-neutral-500 dark:text-neutral-400"
                  }`}
                >
                  {date.getDate()}
                </Text>
              </View>
            );

            return (
              <View key={dateKey} className="items-center">
                <Text className="mb-1 text-xs font-medium text-neutral-400 dark:text-neutral-500">
                  {date.toLocaleDateString(LOCALE_TAG[language], { weekday: "short" }).slice(0, 2)}
                </Text>
                {isBackfillable ? (
                  <Pressable onPress={() => addDoseForDate(dateKey, defaultDoseGrams)}>
                    {dot}
                  </Pressable>
                ) : (
                  dot
                )}
              </View>
            );
          })}
        </View>
        <Text className="mt-3 text-center text-xs text-neutral-400 dark:text-neutral-500">
          {t("home.backfillHint")}
        </Text>
      </View>

      <Text className="mt-4 text-center text-sm font-medium text-neutral-500 dark:text-neutral-400">
        {t("home.weeklyConsistency", {
          taken: currentWeek.takenDays,
          total: currentWeek.totalDays,
        })}
      </Text>

      <Link href="/stats" asChild>
        <Pressable className="mt-4 rounded-2xl bg-neutral-50 p-4 dark:bg-neutral-900">
          <View className="flex-row items-center justify-between">
            <Text className="text-base font-bold text-neutral-900 dark:text-white">
              {t("home.stats")}
            </Text>
            <Ionicons name="chevron-forward" size={18} color="#A3A3A3" />
          </View>

          <View className="mt-3 flex-row items-center justify-between">
            <View>
              <Text className="text-3xl font-extrabold text-neutral-900 dark:text-white">
                {longestStreak}
              </Text>
              <Text className="text-xs text-neutral-400 dark:text-neutral-500">
                {t("home.longestStreakDays")}
              </Text>
            </View>

            <View className="h-10 flex-row items-end gap-1">
              {recentWeeks.map((week) => (
                <View
                  key={week.weekStart}
                  className="w-2 rounded-t-sm bg-lime-400"
                  style={{ height: `${Math.max(week.percentage * 100, 10)}%` }}
                />
              ))}
            </View>
          </View>
        </Pressable>
      </Link>
    </ScrollView>
  );
}
