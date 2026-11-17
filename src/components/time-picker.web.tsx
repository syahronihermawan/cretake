import { useState } from "react";
import { TextInput } from "react-native";

import { isValidTime } from "@/lib/time";

interface TimePickerProps {
  value: string; // "HH:mm"
  onChange: (time: string) => void;
}

export function TimePicker({ value, onChange }: TimePickerProps) {
  const [draft, setDraft] = useState(value);

  const handleBlur = () => {
    if (isValidTime(draft)) {
      onChange(draft);
    } else {
      setDraft(value);
    }
  };

  return (
    <TextInput
      className="mt-2 rounded-lg border border-neutral-300 px-3 py-2 text-neutral-900 dark:border-neutral-700 dark:text-white"
      value={draft}
      onChangeText={setDraft}
      onBlur={handleBlur}
      placeholder="HH:mm"
    />
  );
}
