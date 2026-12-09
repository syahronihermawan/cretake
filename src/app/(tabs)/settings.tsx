import Constants from "expo-constants";
import * as DocumentPicker from "expo-document-picker";
import { router } from "expo-router";
import { File, Paths } from "expo-file-system";
import * as Sharing from "expo-sharing";
import { colorScheme } from "nativewind";
import { useState } from "react";
import { Alert, Linking, Pressable, ScrollView, Switch, Text, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Select } from "@/components/select";
import { TimePicker } from "@/components/time-picker";
import { useTranslation } from "@/hooks/use-translation";
import { parseImportPayload } from "@/lib/backup";
import { requestNotificationPermission } from "@/lib/notifications";
import { toDateKey } from "@/lib/streak";
import { TranslationKey } from "@/lib/translations";
import {
  LanguagePreference,
  ThemePreference,
  WeekStartPreference,
  useSettingsStore,
} from "@/stores/settings-store";
import { useIntakeStore } from "@/stores/intake-store";

const THEME_KEYS: Record<ThemePreference, TranslationKey> = {
  system: "theme.system",
  light: "theme.light",
  dark: "theme.dark",
};

const LANGUAGE_OPTIONS: { value: LanguagePreference; label: string }[] = [
  { value: "system", label: "System" },
  { value: "id", label: "Indonesia" },
  { value: "en", label: "English" },
];

const WEEK_START_KEYS: Record<WeekStartPreference, TranslationKey> = {
  monday: "weekday.monday",
  tuesday: "weekday.tuesday",
  wednesday: "weekday.wednesday",
  thursday: "weekday.thursday",
  friday: "weekday.friday",
  saturday: "weekday.saturday",
  sunday: "weekday.sunday",
};

export default function Settings() {
  const insets = useSafeAreaInsets();
  const { language, t } = useTranslation();
  const reminderEnabled = useSettingsStore((state) => state.reminderEnabled);
  const reminderTime = useSettingsStore((state) => state.reminderTime);
  const defaultDoseGrams = useSettingsStore((state) => state.defaultDoseGrams);
  const theme = useSettingsStore((state) => state.theme);
  const languagePreference = useSettingsStore((state) => state.language);
  const weekStartsOn = useSettingsStore((state) => state.weekStartsOn);
  const setReminderEnabled = useSettingsStore((state) => state.setReminderEnabled);
  const setReminderTime = useSettingsStore((state) => state.setReminderTime);
  const setDefaultDoseGrams = useSettingsStore((state) => state.setDefaultDoseGrams);
  const setTheme = useSettingsStore((state) => state.setTheme);
  const setLanguage = useSettingsStore((state) => state.setLanguage);
  const setWeekStartsOn = useSettingsStore((state) => state.setWeekStartsOn);
  const resetSettings = useSettingsStore((state) => state.resetToDefaults);

  const intakes = useIntakeStore((state) => state.intakes);
  const clearAllIntakes = useIntakeStore((state) => state.clearAll);
  const replaceAllIntakes = useIntakeStore((state) => state.replaceAll);

  const [doseInput, setDoseInput] = useState(String(defaultDoseGrams));

  const themeOptions = (Object.keys(THEME_KEYS) as ThemePreference[]).map((value) => ({
    value,
    label: t(THEME_KEYS[value]),
  }));
  const weekStartOptions = (Object.keys(WEEK_START_KEYS) as WeekStartPreference[]).map((value) => ({
    value,
    label: t(WEEK_START_KEYS[value]),
  }));

  const handleReminderToggle = async (enabled: boolean) => {
    if (enabled) {
      const granted = await requestNotificationPermission();
      if (!granted) {
        Alert.alert(t("settings.notifDeniedTitle"), t("settings.notifDeniedMessage"));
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

  const handleExport = async () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      intakes,
    };
    const file = new File(Paths.cache, `cretake-backup-${toDateKey(new Date())}.json`);

    try {
      await file.write(JSON.stringify(payload, null, 2));
      await Sharing.shareAsync(file.uri, {
        mimeType: "application/json",
        dialogTitle: t("settings.exportData"),
      });
    } catch {
      Alert.alert(t("settings.exportErrorTitle"), t("settings.exportErrorMessage"));
    }
  };

  const handleImport = async () => {
    const result = await DocumentPicker.getDocumentAsync({
      type: "application/json",
      copyToCacheDirectory: true,
    });
    if (result.canceled) return;

    try {
      const raw = await new File(result.assets[0].uri).text();
      const importedIntakes = parseImportPayload(raw, language);

      Alert.alert(
        t("settings.importConfirmTitle"),
        t("settings.importConfirmMessage", {
          importCount: importedIntakes.length,
          currentCount: intakes.length,
        }),
        [
          { text: t("common.cancel"), style: "cancel" },
          {
            text: t("settings.importConfirmAction"),
            style: "destructive",
            onPress: () => replaceAllIntakes(importedIntakes),
          },
        ],
      );
    } catch (error) {
      Alert.alert(
        t("settings.importErrorTitle"),
        error instanceof Error ? error.message : t("settings.importErrorFallback"),
      );
    }
  };

  const handleReset = () => {
    Alert.alert(
      t("settings.resetConfirmTitle"),
      t("settings.resetConfirmMessage"),
      [
        { text: t("common.cancel"), style: "cancel" },
        {
          text: t("settings.resetConfirmAction"),
          style: "destructive",
          onPress: () => {
            clearAllIntakes();
            resetSettings();
            router.replace("/onboarding");
          },
        },
      ],
    );
  };

  return (
    <ScrollView
      className="flex-1 bg-white px-6 dark:bg-black"
      contentContainerStyle={{ paddingTop: insets.top + 16, paddingBottom: 32 }}
    >
      <Text className="mb-4 text-2xl font-extrabold text-neutral-900 dark:text-white">
        {t("settings.title")}
      </Text>
      <Text className="mb-2 ml-1 text-xs font-bold uppercase tracking-wide text-neutral-400 dark:text-neutral-500">
        {t("settings.reminderSection")}
      </Text>
      <View className="rounded-2xl bg-neutral-50 px-4 dark:bg-neutral-900">
        <View className="flex-row items-center justify-between py-4">
          <Text className="text-base font-medium text-neutral-900 dark:text-white">
            {t("settings.reminderActive")}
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

      <Text className="mb-2 ml-1 mt-6 text-xs font-bold uppercase tracking-wide text-neutral-400 dark:text-neutral-500">
        {t("settings.doseSection")}
      </Text>
      <View className="rounded-2xl bg-neutral-50 px-4 py-4 dark:bg-neutral-900">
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

      <Text className="mb-2 ml-1 mt-6 text-xs font-bold uppercase tracking-wide text-neutral-400 dark:text-neutral-500">
        {t("settings.displaySection")}
      </Text>
      <View className="rounded-2xl bg-neutral-50 px-4 dark:bg-neutral-900">
        <View className="flex-row items-center justify-between py-4">
          <Text className="text-base font-medium text-neutral-900 dark:text-white">
            {t("settings.theme")}
          </Text>
          <Select
            label={t("settings.theme")}
            options={themeOptions}
            value={theme}
            onChange={(value) => {
              setTheme(value);
              colorScheme.set(value);
            }}
          />
        </View>

        <View className="border-t border-neutral-100 py-4 dark:border-neutral-800">
          <View className="flex-row items-center justify-between">
            <Text className="text-base font-medium text-neutral-900 dark:text-white">
              {t("settings.language")}
            </Text>
            <Select
              label={t("settings.language")}
              options={LANGUAGE_OPTIONS}
              value={languagePreference}
              onChange={setLanguage}
            />
          </View>
        </View>

        <View className="flex-row items-center justify-between border-t border-neutral-100 py-4 dark:border-neutral-800">
          <Text className="text-base font-medium text-neutral-900 dark:text-white">
            {t("settings.weekStart")}
          </Text>
          <Select
            label={t("settings.weekStart")}
            options={weekStartOptions}
            value={weekStartsOn}
            onChange={setWeekStartsOn}
          />
        </View>
      </View>

      <Text className="mb-2 ml-1 mt-6 text-xs font-bold uppercase tracking-wide text-neutral-400 dark:text-neutral-500">
        {t("settings.dataSection")}
      </Text>
      <View className="rounded-2xl bg-neutral-50 px-4 dark:bg-neutral-900">
        <Pressable onPress={handleExport} className="flex-row items-center justify-between py-4">
          <Text className="text-base font-medium text-neutral-900 dark:text-white">
            {t("settings.exportData")}
          </Text>
          <Text className="text-lime-600 dark:text-lime-400">{t("settings.exportAction")}</Text>
        </Pressable>

        <Pressable
          onPress={handleImport}
          className="flex-row items-center justify-between border-t border-neutral-100 py-4 dark:border-neutral-800"
        >
          <Text className="text-base font-medium text-neutral-900 dark:text-white">
            {t("settings.importData")}
          </Text>
          <Text className="text-lime-600 dark:text-lime-400">{t("settings.importAction")}</Text>
        </Pressable>

        <Pressable
          onPress={handleReset}
          className="flex-row items-center justify-between border-t border-neutral-100 py-4 dark:border-neutral-800"
        >
          <Text className="text-base font-medium text-red-600">{t("settings.resetData")}</Text>
        </Pressable>
      </View>

      <Text className="mb-2 ml-1 mt-6 text-xs font-bold uppercase tracking-wide text-neutral-400 dark:text-neutral-500">
        {t("settings.aboutSection")}
      </Text>
      <View className="rounded-2xl bg-neutral-50 px-4 dark:bg-neutral-900">
        <View className="flex-row items-center justify-between py-4">
          <Text className="text-base font-medium text-neutral-900 dark:text-white">
            {t("settings.version")}
          </Text>
          <Text className="text-neutral-500 dark:text-neutral-400">
            {Constants.expoConfig?.version ?? "-"}
          </Text>
        </View>
        <Pressable
          onPress={() => Linking.openURL("https://github.com/syahronihermawan")}
          className="flex-row items-center justify-between border-t border-neutral-100 py-4 dark:border-neutral-800"
        >
          <Text className="text-base font-medium text-neutral-900 dark:text-white">
            {t("settings.madeBy")}
          </Text>
          <Text className="text-lime-600 dark:text-lime-400">syahronihermawan</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}
