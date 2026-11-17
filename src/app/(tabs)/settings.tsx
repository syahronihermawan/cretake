import Constants from "expo-constants";
import { router } from "expo-router";
import { colorScheme } from "nativewind";
import { useState } from "react";
import {
  Alert,
  Linking,
  Pressable,
  ScrollView,
  Share,
  Switch,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Select } from "@/components/select";
import { TimePicker } from "@/components/time-picker";
import { requestNotificationPermission } from "@/lib/notifications";
import { LanguagePreference, ThemePreference, useSettingsStore } from "@/stores/settings-store";
import { useIntakeStore } from "@/stores/intake-store";

const THEME_OPTIONS: { value: ThemePreference; label: string }[] = [
  { value: "system", label: "System" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
];

const LANGUAGE_OPTIONS: { value: LanguagePreference; label: string }[] = [
  { value: "system", label: "System" },
  { value: "id", label: "Indonesia" },
  { value: "en", label: "English" },
];

export default function Settings() {
  const insets = useSafeAreaInsets();
  const reminderEnabled = useSettingsStore((state) => state.reminderEnabled);
  const reminderTime = useSettingsStore((state) => state.reminderTime);
  const defaultDoseGrams = useSettingsStore((state) => state.defaultDoseGrams);
  const theme = useSettingsStore((state) => state.theme);
  const language = useSettingsStore((state) => state.language);
  const setReminderEnabled = useSettingsStore((state) => state.setReminderEnabled);
  const setReminderTime = useSettingsStore((state) => state.setReminderTime);
  const setDefaultDoseGrams = useSettingsStore((state) => state.setDefaultDoseGrams);
  const setTheme = useSettingsStore((state) => state.setTheme);
  const setLanguage = useSettingsStore((state) => state.setLanguage);
  const resetSettings = useSettingsStore((state) => state.resetToDefaults);

  const intakes = useIntakeStore((state) => state.intakes);
  const clearAllIntakes = useIntakeStore((state) => state.clearAll);

  const [doseInput, setDoseInput] = useState(String(defaultDoseGrams));

  const handleReminderToggle = async (enabled: boolean) => {
    if (enabled) {
      const granted = await requestNotificationPermission();
      if (!granted) {
        Alert.alert(
          "Izin notifikasi ditolak",
          "Nyalakan izin notifikasi untuk app ini di pengaturan device untuk memakai reminder.",
        );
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

  const handleExport = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      intakes,
    };
    Share.share({ message: JSON.stringify(payload, null, 2) });
  };

  const handleReset = () => {
    Alert.alert(
      "Hapus semua data?",
      "Semua riwayat dan pengaturan akan dihapus permanen. Tindakan ini tidak bisa dibatalkan.",
      [
        { text: "Batal", style: "cancel" },
        {
          text: "Hapus semua",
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
        Settings
      </Text>
      <Text className="mb-2 ml-1 text-xs font-bold uppercase tracking-wide text-neutral-400 dark:text-neutral-500">
        Reminder
      </Text>
      <View className="rounded-2xl bg-neutral-50 px-4 dark:bg-neutral-900">
        <View className="flex-row items-center justify-between py-4">
          <Text className="text-base font-medium text-neutral-900 dark:text-white">
            Reminder aktif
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
              Jam reminder
            </Text>
            <TimePicker value={reminderTime} onChange={setReminderTime} />
          </View>
        )}
      </View>

      <Text className="mb-2 ml-1 mt-6 text-xs font-bold uppercase tracking-wide text-neutral-400 dark:text-neutral-500">
        Dosis
      </Text>
      <View className="rounded-2xl bg-neutral-50 px-4 py-4 dark:bg-neutral-900">
        <Text className="text-base font-medium text-neutral-900 dark:text-white">
          Dosis per minum (gram)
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
        Tampilan
      </Text>
      <View className="rounded-2xl bg-neutral-50 px-4 dark:bg-neutral-900">
        <View className="flex-row items-center justify-between py-4">
          <Text className="text-base font-medium text-neutral-900 dark:text-white">Tema</Text>
          <Select
            label="Tema"
            options={THEME_OPTIONS}
            value={theme}
            onChange={(value) => {
              setTheme(value);
              colorScheme.set(value);
            }}
          />
        </View>

        <View className="border-t border-neutral-100 py-4 dark:border-neutral-800">
          <View className="flex-row items-center justify-between">
            <Text className="text-base font-medium text-neutral-900 dark:text-white">Bahasa</Text>
            <Select label="Bahasa" options={LANGUAGE_OPTIONS} value={language} onChange={setLanguage} />
          </View>
          <Text className="mt-1 text-xs text-neutral-400 dark:text-neutral-500">
            Belum aktif — UI masih bahasa Indonesia untuk semua pilihan.
          </Text>
        </View>
      </View>

      <Text className="mb-2 ml-1 mt-6 text-xs font-bold uppercase tracking-wide text-neutral-400 dark:text-neutral-500">
        Data
      </Text>
      <View className="rounded-2xl bg-neutral-50 px-4 dark:bg-neutral-900">
        <Pressable onPress={handleExport} className="flex-row items-center justify-between py-4">
          <Text className="text-base font-medium text-neutral-900 dark:text-white">
            Export data
          </Text>
          <Text className="text-lime-600 dark:text-lime-400">Share</Text>
        </Pressable>

        <Pressable
          onPress={handleReset}
          className="flex-row items-center justify-between border-t border-neutral-100 py-4 dark:border-neutral-800"
        >
          <Text className="text-base font-medium text-red-600">Hapus semua data</Text>
        </Pressable>
      </View>

      <Text className="mb-2 ml-1 mt-6 text-xs font-bold uppercase tracking-wide text-neutral-400 dark:text-neutral-500">
        About
      </Text>
      <View className="rounded-2xl bg-neutral-50 px-4 dark:bg-neutral-900">
        <View className="flex-row items-center justify-between py-4">
          <Text className="text-base font-medium text-neutral-900 dark:text-white">Versi</Text>
          <Text className="text-neutral-500 dark:text-neutral-400">
            {Constants.expoConfig?.version ?? "-"}
          </Text>
        </View>
        <Pressable
          onPress={() => Linking.openURL("https://github.com/helloEmsah")}
          className="flex-row items-center justify-between border-t border-neutral-100 py-4 dark:border-neutral-800"
        >
          <Text className="text-base font-medium text-neutral-900 dark:text-white">Dibuat oleh</Text>
          <Text className="text-lime-600 dark:text-lime-400">helloEmsah</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}
