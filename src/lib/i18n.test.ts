import { resolveLanguage } from "./i18n";

describe("resolveLanguage", () => {
  it("returns the explicit preference when set to id", () => {
    expect(resolveLanguage("id", "en")).toBe("id");
  });

  it("returns the explicit preference when set to en", () => {
    expect(resolveLanguage("en", "id")).toBe("en");
  });

  it("falls back to the device language when preference is system (id)", () => {
    expect(resolveLanguage("system", "id")).toBe("id");
  });

  it("falls back to English when preference is system and device language is not Indonesian", () => {
    expect(resolveLanguage("system", "en")).toBe("en");
    expect(resolveLanguage("system", "fr")).toBe("en");
  });

  it("falls back to English when preference is system and device language is unknown", () => {
    expect(resolveLanguage("system", null)).toBe("en");
    expect(resolveLanguage("system", undefined)).toBe("en");
  });
});
