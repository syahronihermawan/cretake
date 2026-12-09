import { useLocales } from "expo-localization";

import { resolveLanguage } from "@/lib/i18n";
import { translations, TranslationKey } from "@/lib/translations";
import { useSettingsStore } from "@/stores/settings-store";

export function useTranslation() {
  const languagePreference = useSettingsStore((state) => state.language);
  const [deviceLocale] = useLocales();
  const language = resolveLanguage(languagePreference, deviceLocale.languageCode);

  const t = (key: TranslationKey, params?: Record<string, string | number>): string => {
    let text = translations[language][key];
    if (params) {
      for (const [name, value] of Object.entries(params)) {
        text = text.replace(`{${name}}`, String(value));
      }
    }
    return text;
  };

  return { language, t };
}
