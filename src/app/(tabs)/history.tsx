import { Ionicons } from "@expo/vector-icons";
import { Alert, FlatList, Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { formatDisplayDate } from "@/lib/date";
import { Intake } from "@/lib/streak";
import { useIntakeStore } from "@/stores/intake-store";

export default function History() {
  const insets = useSafeAreaInsets();
  const intakes = useIntakeStore((state) => state.intakes);
  const deleteIntake = useIntakeStore((state) => state.deleteIntake);
  const sorted = [...intakes].sort((a, b) => b.takenAt - a.takenAt);

  const handleLongPress = (item: Intake) => {
    Alert.alert(
      "Hapus riwayat?",
      `Hapus catatan minum tanggal ${formatDisplayDate(item.date)}?`,
      [
        { text: "Batal", style: "cancel" },
        { text: "Hapus", style: "destructive", onPress: () => deleteIntake(item.date) },
      ],
    );
  };

  return (
    <View className="flex-1 bg-white px-6 dark:bg-black" style={{ paddingTop: insets.top + 16 }}>
      <Text className="mb-4 text-2xl font-extrabold text-neutral-900 dark:text-white">
        Riwayat
      </Text>
      <Text className="mb-3 text-xs font-medium text-neutral-400 dark:text-neutral-500">
        Tahan salah satu baris untuk menghapus
      </Text>
      <FlatList
        data={sorted}
        keyExtractor={(item) => item.date}
        ItemSeparatorComponent={() => <View className="h-2" />}
        ListEmptyComponent={
          <Text className="mt-6 text-center text-neutral-500 dark:text-neutral-400">
            Belum ada riwayat.
          </Text>
        }
        renderItem={({ item }: { item: Intake }) => (
          <Pressable
            onLongPress={() => handleLongPress(item)}
            className="flex-row items-center gap-3 rounded-2xl bg-neutral-50 px-4 py-3 dark:bg-neutral-900"
          >
            <View className="h-9 w-9 items-center justify-center rounded-full bg-lime-400/15">
              <Ionicons name="flame" size={18} color="#84CC16" />
            </View>
            <Text className="flex-1 font-medium text-neutral-800 dark:text-neutral-200">
              {formatDisplayDate(item.date)}
            </Text>
            <Text className="font-semibold text-neutral-500 dark:text-neutral-400">
              {item.doseGrams}g
            </Text>
          </Pressable>
        )}
      />
    </View>
  );
}
