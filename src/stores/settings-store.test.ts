import { useSettingsStore } from "./settings-store";

beforeEach(() => {
  useSettingsStore.getState().resetToDefaults();
});

describe("useSettingsStore", () => {
  it("has sensible defaults", () => {
    const state = useSettingsStore.getState();
    expect(state.reminderEnabled).toBe(false);
    expect(state.reminderTime).toBe("08:00");
    expect(state.defaultDoseGrams).toBe(5);
    expect(state.theme).toBe("system");
    expect(state.language).toBe("system");
    expect(state.weekStartsOn).toBe("monday");
    expect(state.onboardingCompleted).toBe(false);
  });

  it("updates reminder settings independently", () => {
    useSettingsStore.getState().setReminderEnabled(true);
    useSettingsStore.getState().setReminderTime("20:30");

    const state = useSettingsStore.getState();
    expect(state.reminderEnabled).toBe(true);
    expect(state.reminderTime).toBe("20:30");
  });

  it("updates dose, theme, and language", () => {
    useSettingsStore.getState().setDefaultDoseGrams(10);
    useSettingsStore.getState().setTheme("dark");
    useSettingsStore.getState().setLanguage("en");

    const state = useSettingsStore.getState();
    expect(state.defaultDoseGrams).toBe(10);
    expect(state.theme).toBe("dark");
    expect(state.language).toBe("en");
  });

  it("updates weekStartsOn", () => {
    useSettingsStore.getState().setWeekStartsOn("sunday");

    expect(useSettingsStore.getState().weekStartsOn).toBe("sunday");
  });

  it("completes onboarding", () => {
    expect(useSettingsStore.getState().onboardingCompleted).toBe(false);

    useSettingsStore.getState().completeOnboarding();

    expect(useSettingsStore.getState().onboardingCompleted).toBe(true);
  });

  it("resets every field back to defaults", () => {
    useSettingsStore.getState().setReminderEnabled(true);
    useSettingsStore.getState().setReminderTime("21:00");
    useSettingsStore.getState().setDefaultDoseGrams(20);
    useSettingsStore.getState().setTheme("dark");
    useSettingsStore.getState().setLanguage("en");
    useSettingsStore.getState().setWeekStartsOn("sunday");
    useSettingsStore.getState().completeOnboarding();

    useSettingsStore.getState().resetToDefaults();

    const state = useSettingsStore.getState();
    expect(state.reminderEnabled).toBe(false);
    expect(state.reminderTime).toBe("08:00");
    expect(state.defaultDoseGrams).toBe(5);
    expect(state.theme).toBe("system");
    expect(state.language).toBe("system");
    expect(state.weekStartsOn).toBe("monday");
    expect(state.onboardingCompleted).toBe(false);
  });
});
