import "@/global.css";

import { ThemeProvider } from "@react-navigation/native";
import { Stack } from "expo-router";
import { colorScheme, useColorScheme } from "nativewind";
import { useEffect, useState } from "react";

import { useTranslation } from "@/hooks/use-translation";
import { darkNavigationTheme, lightNavigationTheme } from "@/lib/navigation-theme";
import { cancelReminder, scheduleReminders, setupNotificationHandler } from "@/lib/notifications";
import { useIntakeStore } from "@/stores/intake-store";
import { useSettingsStore } from "@/stores/settings-store";

export default function RootLayout() {
  const [hasHydrated, setHasHydrated] = useState(useSettingsStore.persist.hasHydrated());
  const theme = useSettingsStore((state) => state.theme);
  const reminderEnabled = useSettingsStore((state) => state.reminderEnabled);
  const reminderTime = useSettingsStore((state) => state.reminderTime);
  const takenToday = useIntakeStore((state) => state.isTakenToday());
  const { language } = useTranslation();
  const { colorScheme: resolvedColorScheme } = useColorScheme();

  useEffect(() => {
    return useSettingsStore.persist.onFinishHydration(() => setHasHydrated(true));
  }, []);

  useEffect(() => {
    colorScheme.set(theme);
  }, [theme]);

  useEffect(() => {
    setupNotificationHandler();
  }, []);

  useEffect(() => {
    if (reminderEnabled) {
      scheduleReminders(reminderTime, takenToday, language);
    } else {
      cancelReminder();
    }
  }, [reminderEnabled, reminderTime, takenToday, language]);

  if (!hasHydrated) return null;

  return (
    <ThemeProvider value={resolvedColorScheme === "dark" ? darkNavigationTheme : lightNavigationTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="onboarding" options={{ headerShown: false }} />
      </Stack>
    </ThemeProvider>
  );
}
