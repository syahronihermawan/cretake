import { parseImportPayload } from "./backup";

function validPayload(intakes: unknown[] = []): string {
  return JSON.stringify({ exportedAt: "2026-11-26T00:00:00.000Z", intakes });
}

describe("parseImportPayload", () => {
  it("parses a valid payload with no intakes", () => {
    expect(parseImportPayload(validPayload())).toEqual([]);
  });

  it("parses a valid payload with intakes", () => {
    const intake = { date: "2026-11-01", doseGrams: 5, takenAt: 1 };
    expect(parseImportPayload(validPayload([intake]))).toEqual([intake]);
  });

  it("throws on invalid JSON", () => {
    expect(() => parseImportPayload("not json")).toThrow("File bukan JSON yang valid.");
  });

  it("throws when the top-level shape has no intakes array", () => {
    expect(() => parseImportPayload(JSON.stringify({ exportedAt: "x" }))).toThrow(
      "Format file tidak dikenali",
    );
  });

  it("throws when an entry has a malformed date", () => {
    const intake = { date: "11-2026-01", doseGrams: 5, takenAt: 1 };
    expect(() => parseImportPayload(validPayload([intake]))).toThrow("entri ke-1");
  });

  it("throws when an entry has a non-positive dose", () => {
    const intake = { date: "2026-11-01", doseGrams: 0, takenAt: 1 };
    expect(() => parseImportPayload(validPayload([intake]))).toThrow("entri ke-1");
  });

  it("throws when an entry is missing takenAt", () => {
    const intake = { date: "2026-11-01", doseGrams: 5 };
    expect(() => parseImportPayload(validPayload([intake]))).toThrow("entri ke-1");
  });

  it("identifies the correct index in a mixed valid/invalid list", () => {
    const valid = { date: "2026-11-01", doseGrams: 5, takenAt: 1 };
    const invalid = { date: "2026-11-02", doseGrams: -1, takenAt: 2 };
    expect(() => parseImportPayload(validPayload([valid, invalid]))).toThrow("entri ke-2");
  });
});
