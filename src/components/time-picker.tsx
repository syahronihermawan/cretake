import DateTimePicker, { DateTimePickerAndroid } from "@react-native-community/datetimepicker";
import { useState } from "react";
import { Platform, Pressable, Text } from "react-native";

interface TimePickerProps {
  value: string; // "HH:mm"
  onChange: (time: string) => void;
}

function parseTime(time: string): Date {
  const [hours, minutes] = time.split(":").map(Number);
  const date = new Date();
  date.setHours(hours, minutes, 0, 0);
  return date;
}

function formatTime(date: Date): string {
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  return `${hours}:${minutes}`;
}

export function TimePicker({ value, onChange }: TimePickerProps) {
  const [showPicker, setShowPicker] = useState(false);

  const handlePress = () => {
    if (Platform.OS === "android") {
      DateTimePickerAndroid.open({
        value: parseTime(value),
        mode: "time",
        is24Hour: true,
        onValueChange: (_event, date) => onChange(formatTime(date)),
      });
    } else {
      setShowPicker(true);
    }
  };

  return (
    <>
      <Pressable
        onPress={handlePress}
        className="mt-2 rounded-lg border border-neutral-300 px-3 py-2 dark:border-neutral-700"
      >
        <Text className="text-neutral-900 dark:text-white">{value}</Text>
      </Pressable>
      {showPicker && (
        <DateTimePicker
          value={parseTime(value)}
          mode="time"
          is24Hour
          display="spinner"
          onValueChange={(_event, date) => {
            setShowPicker(false);
            onChange(formatTime(date));
          }}
          onDismiss={() => setShowPicker(false)}
        />
      )}
    </>
  );
}
