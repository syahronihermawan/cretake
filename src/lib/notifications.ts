import * as Notifications from "expo-notifications";

import { useIntakeStore } from "@/stores/intake-store";

export function setupNotificationHandler() {
  Notifications.setNotificationHandler({
    handleNotification: async () => {
      const taken = useIntakeStore.getState().isTakenToday();
      return {
        shouldShowBanner: !taken,
        shouldShowList: !taken,
        shouldPlaySound: !taken,
        shouldSetBadge: false,
      };
    },
  });
}

export async function requestNotificationPermission(): Promise<boolean> {
  const { status } = await Notifications.requestPermissionsAsync();
  return status === "granted";
}

export async function scheduleDailyReminder(time: string): Promise<void> {
  const [hour, minute] = time.split(":").map(Number);

  await Notifications.cancelAllScheduledNotificationsAsync();
  await Notifications.scheduleNotificationAsync({
    content: {
      title: "Waktunya minum creatine",
      body: "Jangan lupa tandai di app setelah minum.",
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DAILY,
      hour,
      minute,
    },
  });
}

export async function cancelReminder(): Promise<void> {
  await Notifications.cancelAllScheduledNotificationsAsync();
}
