import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Modal, Pressable, Text } from "react-native";

interface SelectOption<T extends string> {
  value: T;
  label: string;
}

interface SelectProps<T extends string> {
  label: string;
  options: SelectOption<T>[];
  value: T;
  onChange: (value: T) => void;
}

export function Select<T extends string>({ label, options, value, onChange }: SelectProps<T>) {
  const [open, setOpen] = useState(false);
  const selected = options.find((option) => option.value === value);

  return (
    <>
      <Pressable
        onPress={() => setOpen(true)}
        className="flex-row items-center gap-1 rounded-full bg-neutral-100 px-3 py-1.5 dark:bg-neutral-800"
      >
        <Text className="font-semibold text-neutral-800 dark:text-neutral-200">
          {selected?.label ?? ""}
        </Text>
        <Ionicons name="chevron-down" size={14} color="#A3A3A3" />
      </Pressable>

      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <Pressable className="flex-1 justify-end bg-black/40" onPress={() => setOpen(false)}>
          <Pressable onPress={() => {}} className="rounded-t-3xl bg-white p-4 dark:bg-neutral-900">
            <Text className="mb-2 px-2 text-xs font-bold uppercase tracking-wide text-neutral-400 dark:text-neutral-500">
              {label}
            </Text>
            {options.map((option) => (
              <Pressable
                key={option.value}
                onPress={() => {
                  onChange(option.value);
                  setOpen(false);
                }}
                className="flex-row items-center justify-between rounded-xl px-3 py-3"
              >
                <Text
                  className={
                    option.value === value
                      ? "text-base font-bold text-lime-600 dark:text-lime-400"
                      : "text-base text-neutral-800 dark:text-neutral-200"
                  }
                >
                  {option.label}
                </Text>
                {option.value === value && <Ionicons name="checkmark" size={18} color="#84CC16" />}
              </Pressable>
            ))}
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}
