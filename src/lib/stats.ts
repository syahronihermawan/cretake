import { Language } from "@/lib/i18n";
import { parseDateKey, WEEKDAY_INDEX } from "@/lib/date";
import { Intake, toDateKey } from "@/lib/streak";
import { WeekStartPreference } from "@/stores/settings-store";

const MS_PER_DAY = 24 * 60 * 60 * 1000;

const MONTH_LABELS: Record<Language, string[]> = {
  id: [
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember",
  ],
  en: [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ],
};

export function getMonthLabels(language: Language): string[] {
  return MONTH_LABELS[language];
}

export function getLongestStreak(intakes: Intake[]): number {
  if (intakes.length === 0) return 0;

  const sortedDates = [...new Set(intakes.map((intake) => intake.date))]
    .map(parseDateKey)
    .sort((a, b) => a.getTime() - b.getTime());

  let longest = 1;
  let current = 1;
  for (let i = 1; i < sortedDates.length; i++) {
    const diffDays = Math.round((sortedDates[i].getTime() - sortedDates[i - 1].getTime()) / MS_PER_DAY);
    current = diffDays === 1 ? current + 1 : 1;
    longest = Math.max(longest, current);
  }

  return longest;
}

export function getTotalGrams(intakes: Intake[]): number {
  return intakes.reduce((sum, intake) => sum + intake.doseGrams, 0);
}

export interface WeeklyAdherence {
  weekStart: string;
  takenDays: number;
  totalDays: number;
  percentage: number;
}

export function getWeeklyAdherence(
  intakes: Intake[],
  weeksCount: number,
  weekStartsOn: WeekStartPreference,
  today: Date = new Date(),
): WeeklyAdherence[] {
  const takenDates = new Set(intakes.map((intake) => intake.date));

  const todayMidnight = new Date(today);
  todayMidnight.setHours(0, 0, 0, 0);

  const firstDayIndex = WEEKDAY_INDEX[weekStartsOn];
  const offsetFromStart = (todayMidnight.getDay() - firstDayIndex + 7) % 7;
  const currentWeekStart = new Date(todayMidnight);
  currentWeekStart.setDate(currentWeekStart.getDate() - offsetFromStart);

  const weeks: WeeklyAdherence[] = [];
  for (let weeksAgo = weeksCount - 1; weeksAgo >= 0; weeksAgo--) {
    const weekStart = new Date(currentWeekStart);
    weekStart.setDate(weekStart.getDate() - weeksAgo * 7);

    const elapsedDays = Array.from({ length: 7 }, (_, index) => {
      const date = new Date(weekStart);
      date.setDate(date.getDate() + index);
      return date;
    }).filter((date) => date.getTime() <= todayMidnight.getTime());

    const takenDays = elapsedDays.filter((date) => takenDates.has(toDateKey(date))).length;

    weeks.push({
      weekStart: toDateKey(weekStart),
      takenDays,
      totalDays: elapsedDays.length,
      percentage: elapsedDays.length === 0 ? 0 : takenDays / elapsedDays.length,
    });
  }

  return weeks;
}

export interface MonthGroup {
  key: string;
  label: string;
  totalDays: number;
  totalGrams: number;
  intakes: Intake[];
}

export function groupIntakesByMonth(intakes: Intake[], language: Language = "id"): MonthGroup[] {
  const groups = new Map<string, Intake[]>();
  for (const intake of intakes) {
    const monthKey = intake.date.slice(0, 7); // YYYY-MM
    const bucket = groups.get(monthKey);
    if (bucket) {
      bucket.push(intake);
    } else {
      groups.set(monthKey, [intake]);
    }
  }

  return [...groups.entries()]
    .sort(([a], [b]) => (a < b ? 1 : -1))
    .map(([key, groupIntakes]) => {
      const month = Number(key.slice(5, 7));
      const year = Number(key.slice(0, 4));
      const sorted = [...groupIntakes].sort((a, b) => b.takenAt - a.takenAt);
      const uniqueDays = new Set(sorted.map((intake) => intake.date)).size;

      return {
        key,
        label: `${MONTH_LABELS[language][month - 1]} ${year}`,
        totalDays: uniqueDays,
        totalGrams: sorted.reduce((sum, intake) => sum + intake.doseGrams, 0),
        intakes: sorted,
      };
    });
}

export interface MonthDay {
  dateKey: string;
  day: number;
  inMonth: boolean;
  taken: boolean;
}

export function getMonthGrid(
  intakes: Intake[],
  year: number,
  month: number,
  weekStartsOn: WeekStartPreference,
): MonthDay[] {
  const takenDates = new Set(intakes.map((intake) => intake.date));
  const firstDayIndex = WEEKDAY_INDEX[weekStartsOn];

  const firstOfMonth = new Date(year, month, 1);
  const lastOfMonth = new Date(year, month + 1, 0);

  const leadingOffset = (firstOfMonth.getDay() - firstDayIndex + 7) % 7;
  const gridStart = new Date(firstOfMonth);
  gridStart.setDate(gridStart.getDate() - leadingOffset);

  const trailingOffset = 6 - ((lastOfMonth.getDay() - firstDayIndex + 7) % 7);
  const gridEnd = new Date(lastOfMonth);
  gridEnd.setDate(gridEnd.getDate() + trailingOffset);

  const totalDays = Math.round((gridEnd.getTime() - gridStart.getTime()) / MS_PER_DAY) + 1;

  return Array.from({ length: totalDays }, (_, index) => {
    const date = new Date(gridStart);
    date.setDate(date.getDate() + index);
    const dateKey = toDateKey(date);

    return {
      dateKey,
      day: date.getDate(),
      inMonth: date.getMonth() === month && date.getFullYear() === year,
      taken: takenDates.has(dateKey),
    };
  });
}
