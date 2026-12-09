import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useTranslation } from "@/hooks/use-translation";
import { getWeekDays } from "@/lib/date";
import { LOCALE_TAG } from "@/lib/i18n";
import {
  getLongestStreak,
  getMonthGrid,
  getMonthLabels,
  getTotalGrams,
  getWeeklyAdherence,
} from "@/lib/stats";
import { useIntakeStore } from "@/stores/intake-store";
import { useSettingsStore } from "@/stores/settings-store";

const WEEKS_SHOWN = 8;

function SummaryCard({ label, value }: { label: string; value: string }) {
  return (
    <View className="flex-1 items-center rounded-2xl bg-neutral-50 py-4 dark:bg-neutral-900">
      <Text className="text-2xl font-extrabold text-neutral-900 dark:text-white">{value}</Text>
      <Text className="mt-1 text-center text-xs font-medium text-neutral-400 dark:text-neutral-500">
        {label}
      </Text>
    </View>
  );
}

export default function Stats() {
  const insets = useSafeAreaInsets();
  const { language, t } = useTranslation();
  const intakes = useIntakeStore((state) => state.intakes);
  const weekStartsOn = useSettingsStore((state) => state.weekStartsOn);
  const monthLabels = getMonthLabels(language);

  const today = new Date();
  const [viewedYear, setViewedYear] = useState(today.getFullYear());
  const [viewedMonth, setViewedMonth] = useState(today.getMonth());

  const longestStreak = getLongestStreak(intakes);
  const totalDaysLogged = new Set(intakes.map((intake) => intake.date)).size;
  const totalGrams = getTotalGrams(intakes);
  const weeklyAdherence = getWeeklyAdherence(intakes, WEEKS_SHOWN, weekStartsOn, today);
  const monthGrid = getMonthGrid(intakes, viewedYear, viewedMonth, weekStartsOn);
  const weekdayLabels = getWeekDays(weekStartsOn, today).map((date) =>
    date.toLocaleDateString(LOCALE_TAG[language], { weekday: "short" }).slice(0, 2),
  );

  const isCurrentMonth = viewedYear === today.getFullYear() && viewedMonth === today.getMonth();

  const goToPrevMonth = () => {
    if (viewedMonth === 0) {
      setViewedMonth(11);
      setViewedYear((year) => year - 1);
    } else {
      setViewedMonth((month) => month - 1);
    }
  };

  const goToNextMonth = () => {
    if (isCurrentMonth) return;
    if (viewedMonth === 11) {
      setViewedMonth(0);
      setViewedYear((year) => year + 1);
    } else {
      setViewedMonth((month) => month + 1);
    }
  };

  return (
    <ScrollView
      className="flex-1 bg-white px-6 dark:bg-black"
      contentContainerStyle={{ paddingTop: insets.top + 16, paddingBottom: 32 }}
    >
      <Text className="mb-4 text-2xl font-extrabold text-neutral-900 dark:text-white">
        {t("stats.title")}
      </Text>

      <View className="flex-row gap-3">
        <SummaryCard label={t("home.longestStreakDays")} value={String(longestStreak)} />
        <SummaryCard label={t("stats.totalDaysLogged")} value={String(totalDaysLogged)} />
        <SummaryCard label={t("stats.totalGrams")} value={`${totalGrams}g`} />
      </View>

      <View className="mt-8 rounded-2xl bg-neutral-50 p-4 dark:bg-neutral-900">
        <View className="flex-row items-center justify-between">
          <Pressable onPress={goToPrevMonth} hitSlop={8}>
            <Ionicons name="chevron-back" size={20} color="#A3A3A3" />
          </Pressable>
          <Text className="text-base font-bold text-neutral-900 dark:text-white">
            {monthLabels[viewedMonth]} {viewedYear}
          </Text>
          <Pressable onPress={goToNextMonth} hitSlop={8} disabled={isCurrentMonth}>
            <Ionicons
              name="chevron-forward"
              size={20}
              color={isCurrentMonth ? "#D4D4D4" : "#A3A3A3"}
            />
          </Pressable>
        </View>

        <View className="mt-4 flex-row justify-between">
          {weekdayLabels.map((label, index) => (
            <Text
              key={index}
              className="w-9 text-center text-xs font-medium text-neutral-400 dark:text-neutral-500"
            >
              {label}
            </Text>
          ))}
        </View>

        <View className="mt-2 flex-row flex-wrap">
          {monthGrid.map((cell) => (
            <View key={cell.dateKey} className="items-center py-1" style={{ width: `${100 / 7}%` }}>
              <View
                className={`h-8 w-8 items-center justify-center rounded-full ${
                  cell.taken ? "bg-lime-400" : "bg-transparent"
                } ${!cell.inMonth ? "opacity-20" : ""}`}
              >
                <Text
                  className={`text-xs font-semibold ${
                    cell.taken ? "text-black" : "text-neutral-500 dark:text-neutral-400"
                  }`}
                >
                  {cell.day}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      <View className="mt-8 rounded-2xl bg-neutral-50 p-4 dark:bg-neutral-900">
        <Text className="text-base font-bold text-neutral-900 dark:text-white">
          {t("stats.weeklyConsistencyTitle")}
        </Text>
        <Text className="mt-1 text-xs text-neutral-400 dark:text-neutral-500">
          {t("stats.weeksRecent", { count: WEEKS_SHOWN })}
        </Text>

        <View className="mt-6 flex-row items-end gap-1.5">
          {weeklyAdherence.map((week, index) => {
            const isLast = index === weeklyAdherence.length - 1;
            const barHeight = Math.round(week.percentage * 100);

            return (
              <View key={week.weekStart} className="flex-1 items-center">
                <Text
                  className="mb-1 text-[10px] font-semibold text-lime-600 dark:text-lime-400"
                  style={{ opacity: isLast ? 1 : 0 }}
                >
                  {barHeight}%
                </Text>
                <View
                  className="w-full justify-end overflow-hidden rounded-md bg-neutral-100 dark:bg-neutral-800/60"
                  style={{ height: 96 }}
                >
                  <View className="w-full rounded-t-md bg-lime-400" style={{ height: `${barHeight}%` }} />
                </View>
              </View>
            );
          })}
        </View>
      </View>
    </ScrollView>
  );
}
