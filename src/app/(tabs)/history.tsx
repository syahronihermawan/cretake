import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Alert, Modal, Pressable, SectionList, Text, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useTranslation } from "@/hooks/use-translation";
import { formatDisplayDate } from "@/lib/date";
import { LOCALE_TAG } from "@/lib/i18n";
import { groupIntakesByMonth } from "@/lib/stats";
import { Intake } from "@/lib/streak";
import { useIntakeStore } from "@/stores/intake-store";

export default function History() {
  const insets = useSafeAreaInsets();
  const { language, t } = useTranslation();
  const intakes = useIntakeStore((state) => state.intakes);
  const deleteByTakenAt = useIntakeStore((state) => state.deleteByTakenAt);
  const updateDose = useIntakeStore((state) => state.updateDose);
  const monthGroups = groupIntakesByMonth(intakes, language);

  // Only the newest month is expanded by default; this holds the months the user flipped from
  // that default, and is cleared whenever the tab loses focus so it reopens in the default state.
  const [toggledMonths, setToggledMonths] = useState<Set<string>>(new Set());
  useFocusEffect(useCallback(() => () => setToggledMonths(new Set()), []));

  const isExpanded = (key: string) => (key === monthGroups[0]?.key) !== toggledMonths.has(key);
  const toggleMonth = (key: string) =>
    setToggledMonths((current) => {
      const next = new Set(current);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });

  const [editingItem, setEditingItem] = useState<Intake | null>(null);
  const [doseInput, setDoseInput] = useState("");

  const handleLongPress = (item: Intake) => {
    Alert.alert(
      t("history.deleteTitle"),
      t("history.deleteMessage", {
        dose: item.doseGrams,
        date: formatDisplayDate(item.date, language),
      }),
      [
        { text: t("common.cancel"), style: "cancel" },
        {
          text: t("common.delete"),
          style: "destructive",
          onPress: () => deleteByTakenAt(item.takenAt),
        },
      ],
    );
  };

  const handlePress = (item: Intake) => {
    setEditingItem(item);
    setDoseInput(String(item.doseGrams));
  };

  const handleSaveDose = () => {
    if (!editingItem) return;
    const parsed = Number(doseInput);
    if (Number.isNaN(parsed) || parsed <= 0) return;
    updateDose(editingItem.takenAt, parsed);
    setEditingItem(null);
  };

  return (
    <View className="flex-1 bg-white px-6 dark:bg-black" style={{ paddingTop: insets.top + 16 }}>
      <Text className="mb-4 text-2xl font-extrabold text-neutral-900 dark:text-white">
        {t("history.title")}
      </Text>
      <Text className="mb-3 text-xs font-medium text-neutral-400 dark:text-neutral-500">
        {t("history.hint")}
      </Text>
      <SectionList
        sections={monthGroups.map((group) => ({
          ...group,
          data: isExpanded(group.key) ? group.intakes : [],
        }))}
        keyExtractor={(item) => String(item.takenAt)}
        stickySectionHeadersEnabled
        ItemSeparatorComponent={() => <View className="h-2" />}
        SectionSeparatorComponent={() => <View className="h-4" />}
        ListEmptyComponent={
          <Text className="mt-6 text-center text-neutral-500 dark:text-neutral-400">
            {t("history.empty")}
          </Text>
        }
        renderSectionHeader={({ section }) => (
          <Pressable
            onPress={() => toggleMonth(section.key)}
            accessibilityRole="button"
            accessibilityState={{ expanded: isExpanded(section.key) }}
            className="mb-2 flex-row items-center justify-between bg-white py-1 dark:bg-black"
          >
            <View className="flex-row items-center gap-1">
              <Ionicons
                name={isExpanded(section.key) ? "chevron-down" : "chevron-forward"}
                size={14}
                color="#A3A3A3"
              />
              <Text className="text-sm font-bold text-neutral-900 dark:text-white">
                {section.label}
              </Text>
            </View>
            <Text className="text-xs font-medium text-neutral-400 dark:text-neutral-500">
              {t("history.sectionSummary", { days: section.totalDays, grams: section.totalGrams })}
            </Text>
          </Pressable>
        )}
        renderItem={({ item }: { item: Intake }) => (
          <Pressable
            onPress={() => handlePress(item)}
            onLongPress={() => handleLongPress(item)}
            className="flex-row items-center gap-3 rounded-2xl bg-neutral-50 px-4 py-3 dark:bg-neutral-900"
          >
            <View className="h-9 w-9 items-center justify-center rounded-full bg-lime-400/15">
              <Ionicons name="flame" size={18} color="#84CC16" />
            </View>
            <View className="flex-1">
              <Text className="font-medium text-neutral-800 dark:text-neutral-200">
                {formatDisplayDate(item.date, language)}
              </Text>
              <Text className="text-xs text-neutral-400 dark:text-neutral-500">
                {new Date(item.takenAt).toLocaleTimeString(LOCALE_TAG[language], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </Text>
            </View>
            <Text className="font-semibold text-neutral-500 dark:text-neutral-400">
              {item.doseGrams}g
            </Text>
          </Pressable>
        )}
      />

      <Modal
        visible={editingItem !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setEditingItem(null)}
      >
        <Pressable
          className="flex-1 justify-end bg-black/40"
          onPress={() => setEditingItem(null)}
        >
          <Pressable onPress={() => {}} className="rounded-t-3xl bg-white p-4 dark:bg-neutral-900">
            <Text className="mb-1 px-2 text-xs font-bold uppercase tracking-wide text-neutral-400 dark:text-neutral-500">
              {t("history.editDoseTitle")}
            </Text>
            {editingItem && (
              <Text className="mb-3 px-2 text-sm text-neutral-500 dark:text-neutral-400">
                {formatDisplayDate(editingItem.date, language)}
              </Text>
            )}
            <TextInput
              className="mx-2 rounded-lg border border-neutral-300 px-3 py-2 text-neutral-900 dark:border-neutral-700 dark:text-white"
              value={doseInput}
              onChangeText={setDoseInput}
              keyboardType="numeric"
              autoFocus
            />
            <View className="mt-4 flex-row gap-3 px-2 pb-2">
              <Pressable
                onPress={() => setEditingItem(null)}
                className="flex-1 items-center rounded-full border border-neutral-300 py-3 dark:border-neutral-700"
              >
                <Text className="font-semibold text-neutral-700 dark:text-neutral-300">
                  {t("common.cancel")}
                </Text>
              </Pressable>
              <Pressable
                onPress={handleSaveDose}
                className="flex-1 items-center rounded-full bg-lime-400 py-3"
              >
                <Text className="font-semibold text-black">{t("common.save")}</Text>
              </Pressable>
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}
