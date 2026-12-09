import { Language } from "@/lib/i18n";
import { Intake } from "@/lib/streak";
import { translations } from "@/lib/translations";

const DATE_KEY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function isValidIntake(value: unknown): value is Intake {
  if (typeof value !== "object" || value === null) return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.date === "string" &&
    DATE_KEY_PATTERN.test(candidate.date) &&
    typeof candidate.doseGrams === "number" &&
    candidate.doseGrams > 0 &&
    typeof candidate.takenAt === "number"
  );
}

/**
 * Parses and validates an exported backup JSON string, as produced by the
 * Export feature (`{ exportedAt, intakes }`). Throws a user-facing error
 * message on any structural or per-entry validation failure.
 */
export function parseImportPayload(raw: string, language: Language = "id"): Intake[] {
  const text = translations[language];

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new Error(text["backup.invalidJson"]);
  }

  if (typeof parsed !== "object" || parsed === null || !Array.isArray((parsed as { intakes?: unknown }).intakes)) {
    throw new Error(text["backup.unrecognizedFormat"]);
  }

  const intakes = (parsed as { intakes: unknown[] }).intakes;
  intakes.forEach((item, index) => {
    if (!isValidIntake(item)) {
      throw new Error(text["backup.invalidEntry"].replace("{index}", String(index + 1)));
    }
  });

  return intakes as Intake[];
}
