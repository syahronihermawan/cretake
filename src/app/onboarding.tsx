import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { Alert, Pressable, Switch, Text, TextInput, View } from "react-native";

import { TimePicker } from "@/components/time-picker";
import { useTranslation } from "@/hooks/use-translation";
import { requestNotificationPermission } from "@/lib/notifications";
import { useSettingsStore } from "@/stores/settings-store";

export default function Onboarding() {
  const { t } = useTranslation();
  const reminderEnabled = useSettingsStore((state) => state.reminderEnabled);
  const reminderTime = useSettingsStore((state) => state.reminderTime);
  const defaultDoseGrams = useSettingsStore((state) => state.defaultDoseGrams);
  const setReminderEnabled = useSettingsStore((state) => state.setReminderEnabled);
  const setReminderTime = useSettingsStore((state) => state.setReminderTime);
  const setDefaultDoseGrams = useSettingsStore((state) => state.setDefaultDoseGrams);
  const completeOnboarding = useSettingsStore((state) => state.completeOnboarding);

  const [doseInput, setDoseInput] = useState(String(defaultDoseGrams));

  const handleReminderToggle = async (enabled: boolean) => {
    if (enabled) {
      const granted = await requestNotificationPermission();
      if (!granted) {
        Alert.alert(t("settings.notifDeniedTitle"), t("onboarding.notifDeniedMessage"));
        return;
      }
    }
    setReminderEnabled(enabled);
  };

  const handleDoseBlur = () => {
    const parsed = Number(doseInput);
    if (!Number.isNaN(parsed) && parsed > 0) {
      setDefaultDoseGrams(parsed);
      setDoseInput(String(parsed));
    } else {
      setDoseInput(String(defaultDoseGrams));
    }
  };

  const handleStart = () => {
    completeOnboarding();
    router.replace("/");
  };

  return (
    <View className="flex-1 justify-center bg-white px-6 dark:bg-black">
      <View className="h-16 w-16 items-center justify-center rounded-full bg-lime-400">
        <Ionicons name="flame" size={32} color="#000000" />
      </View>

      <Text className="mt-6 text-2xl font-extrabold text-neutral-900 dark:text-white">
        {t("onboarding.welcome")}
      </Text>
      <Text className="mt-2 text-neutral-500 dark:text-neutral-400">{t("onboarding.intro")}</Text>

      <View className="mt-8 rounded-2xl bg-neutral-50 px-4 dark:bg-neutral-900">
        <View className="flex-row items-center justify-between py-4">
          <Text className="text-base font-medium text-neutral-900 dark:text-white">
            {t("onboarding.enableReminder")}
          </Text>
          <Switch
            value={reminderEnabled}
            onValueChange={handleReminderToggle}
            trackColor={{ false: "#D4D4D4", true: "#A3E635" }}
            thumbColor="#FFFFFF"
            ios_backgroundColor="#D4D4D4"
          />
        </View>

        {reminderEnabled && (
          <View className="border-t border-neutral-100 py-4 dark:border-neutral-800">
            <Text className="text-base font-medium text-neutral-900 dark:text-white">
              {t("settings.reminderTime")}
            </Text>
            <TimePicker value={reminderTime} onChange={setReminderTime} />
          </View>
        )}
      </View>

      <View className="mt-4 rounded-2xl bg-neutral-50 px-4 py-4 dark:bg-neutral-900">
        <Text className="text-base font-medium text-neutral-900 dark:text-white">
          {t("settings.dosePerIntake")}
        </Text>
        <TextInput
          className="mt-2 rounded-lg border border-neutral-300 px-3 py-2 text-neutral-900 dark:border-neutral-700 dark:text-white"
          value={doseInput}
          onChangeText={setDoseInput}
          onBlur={handleDoseBlur}
          keyboardType="numeric"
        />
      </View>

      <Pressable
        onPress={handleStart}
        className="mt-10 items-center rounded-full bg-lime-400 py-4 shadow-lg"
      >
        <Text className="text-base font-bold text-black">{t("onboarding.start")}</Text>
      </Pressable>
    </View>
  );
}
