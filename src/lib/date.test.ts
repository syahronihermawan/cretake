import { formatDisplayDate } from "./date";

describe("formatDisplayDate", () => {
  it("formats a date key into a readable Indonesian date", () => {
    expect(formatDisplayDate("2026-11-17")).toBe("17 Nov 2026");
  });

  it("does not zero-pad the day in the output", () => {
    expect(formatDisplayDate("2026-01-05")).toBe("5 Jan 2026");
  });
});
