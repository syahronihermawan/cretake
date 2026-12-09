import { LanguagePreference } from "@/stores/settings-store";

export type Language = "id" | "en";

export const LOCALE_TAG: Record<Language, string> = {
  id: "id-ID",
  en: "en-US",
};

/**
 * Resolves the settings' language preference to a concrete language.
 * "system" falls back to the device's language code, defaulting to English
 * for anything other than Indonesian.
 */
export function resolveLanguage(
  preference: LanguagePreference,
  deviceLanguageCode: string | null | undefined,
): Language {
  if (preference === "id" || preference === "en") return preference;
  return deviceLanguageCode === "id" ? "id" : "en";
}
