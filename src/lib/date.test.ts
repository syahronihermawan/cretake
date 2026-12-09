import { formatDisplayDate, getWeekDays } from "./date";

describe("formatDisplayDate", () => {
  it("formats a date key into a readable Indonesian date", () => {
    expect(formatDisplayDate("2026-11-17")).toBe("17 Nov 2026");
  });

  it("does not zero-pad the day in the output", () => {
    expect(formatDisplayDate("2026-01-05")).toBe("5 Jan 2026");
  });

  it("formats in English when language is en", () => {
    expect(formatDisplayDate("2026-11-17", "en")).toBe("Nov 17, 2026");
  });
});

describe("getWeekDays", () => {
  function days(dates: Date[]): number[] {
    return dates.map((date) => date.getDate());
  }

  it("builds a Monday-first week containing today (Wednesday)", () => {
    const wednesday = new Date(2026, 10, 18); // Nov 18 2026 is a Wednesday
    const week = getWeekDays("monday", wednesday);

    expect(week).toHaveLength(7);
    expect(days(week)).toEqual([16, 17, 18, 19, 20, 21, 22]);
    expect(week[0].getDay()).toBe(1); // Monday
  });

  it("builds a Sunday-first week containing today (Wednesday)", () => {
    const wednesday = new Date(2026, 10, 18);
    const week = getWeekDays("sunday", wednesday);

    expect(days(week)).toEqual([15, 16, 17, 18, 19, 20, 21]);
    expect(week[0].getDay()).toBe(0); // Sunday
  });

  it("keeps today as the first day when it already matches weekStartsOn", () => {
    const monday = new Date(2026, 10, 16); // Nov 16 2026 is a Monday
    const week = getWeekDays("monday", monday);

    expect(days(week)).toEqual([16, 17, 18, 19, 20, 21, 22]);
  });

  it("builds a Friday-first week containing today (Wednesday)", () => {
    const wednesday = new Date(2026, 10, 18);
    const week = getWeekDays("friday", wednesday);

    expect(days(week)).toEqual([13, 14, 15, 16, 17, 18, 19]);
    expect(week[0].getDay()).toBe(5); // Friday
  });

  it("wraps across a month boundary", () => {
    const sunday = new Date(2026, 10, 1); // Nov 1 2026 is a Sunday
    const week = getWeekDays("monday", sunday);

    expect(week.map((d) => `${d.getMonth() + 1}-${d.getDate()}`)).toEqual([
      "10-26",
      "10-27",
      "10-28",
      "10-29",
      "10-30",
      "10-31",
      "11-1",
    ]);
  });
});
