import { Language, LOCALE_TAG } from "@/lib/i18n";
import { WeekStartPreference } from "@/stores/settings-store";

export const WEEKDAY_INDEX: Record<WeekStartPreference, number> = {
  sunday: 0,
  monday: 1,
  tuesday: 2,
  wednesday: 3,
  thursday: 4,
  friday: 5,
  saturday: 6,
};

export function parseDateKey(dateKey: string): Date {
  const [year, month, day] = dateKey.split("-").map(Number);
  return new Date(year, month - 1, day);
}

export function formatDisplayDate(dateKey: string, language: Language = "id"): string {
  const date = parseDateKey(dateKey);
  return date.toLocaleDateString(LOCALE_TAG[language], {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function getWeekDays(weekStartsOn: WeekStartPreference, today: Date): Date[] {
  const start = new Date(today);
  start.setHours(0, 0, 0, 0);

  const firstDayIndex = WEEKDAY_INDEX[weekStartsOn];
  const offsetFromStart = (start.getDay() - firstDayIndex + 7) % 7;
  start.setDate(start.getDate() - offsetFromStart);

  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(start);
    date.setDate(date.getDate() + index);
    return date;
  });
}
