import * as Notifications from "expo-notifications";

import { Language } from "@/lib/i18n";
import { translations } from "@/lib/translations";

const REMINDER_WINDOW_DAYS = 14;

export function setupNotificationHandler() {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });
}

export async function requestNotificationPermission(): Promise<boolean> {
  const { status } = await Notifications.requestPermissionsAsync();
  return status === "granted";
}

/**
 * Schedules one notification per day for the next `REMINDER_WINDOW_DAYS` days
 * (skipping today if already taken, or if today's reminder time already passed).
 * Each notification fires once and is never re-evaluated at delivery time, so
 * this must be re-called whenever reminderTime, reminderEnabled, or today's
 * taken status changes (see src/app/_layout.tsx).
 */
export async function scheduleReminders(
  time: string,
  takenToday: boolean,
  language: Language = "id",
): Promise<void> {
  const [hour, minute] = time.split(":").map(Number);
  const text = translations[language];

  await Notifications.cancelAllScheduledNotificationsAsync();

  const now = new Date();
  for (let dayOffset = 0; dayOffset < REMINDER_WINDOW_DAYS; dayOffset++) {
    if (dayOffset === 0 && takenToday) continue;

    const fireDate = new Date(now);
    fireDate.setDate(fireDate.getDate() + dayOffset);
    fireDate.setHours(hour, minute, 0, 0);

    if (fireDate.getTime() <= now.getTime()) continue;

    await Notifications.scheduleNotificationAsync({
      content: {
        title: text["notification.title"],
        body: text["notification.body"],
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: fireDate,
      },
    });
  }
}

export async function cancelReminder(): Promise<void> {
  await Notifications.cancelAllScheduledNotificationsAsync();
}
