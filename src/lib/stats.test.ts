import {
  getLongestStreak,
  getMonthGrid,
  getTotalGrams,
  getWeeklyAdherence,
  groupIntakesByMonth,
} from "./stats";
import { Intake, toDateKey } from "./streak";

function intakeFor(date: Date, doseGrams = 5): Intake {
  return { date: toDateKey(date), doseGrams, takenAt: date.getTime() };
}

function daysAgo(today: Date, days: number): Date {
  const date = new Date(today);
  date.setDate(date.getDate() - days);
  return date;
}

describe("getLongestStreak", () => {
  it("returns 0 for no intakes", () => {
    expect(getLongestStreak([])).toBe(0);
  });

  const today = new Date(2026, 10, 17);

  it("returns the single run length when there is only one streak", () => {
    const intakes = [intakeFor(today), intakeFor(daysAgo(today, 1)), intakeFor(daysAgo(today, 2))];
    expect(getLongestStreak(intakes)).toBe(3);
  });

  it("picks the longest of several separate runs", () => {
    const intakes = [
      intakeFor(daysAgo(today, 10)),
      intakeFor(daysAgo(today, 9)),
      // gap
      intakeFor(daysAgo(today, 5)),
      intakeFor(daysAgo(today, 4)),
      intakeFor(daysAgo(today, 3)),
      // gap
      intakeFor(today),
    ];
    expect(getLongestStreak(intakes)).toBe(3);
  });

  it("is unaffected by intake order in the array", () => {
    const intakes = [intakeFor(daysAgo(today, 1)), intakeFor(today), intakeFor(daysAgo(today, 2))];
    expect(getLongestStreak(intakes)).toBe(3);
  });
});

describe("getTotalGrams", () => {
  it("returns 0 for no intakes", () => {
    expect(getTotalGrams([])).toBe(0);
  });

  it("sums doseGrams across all intakes", () => {
    const today = new Date(2026, 10, 17);
    const intakes = [intakeFor(today, 5), intakeFor(daysAgo(today, 1), 10)];
    expect(getTotalGrams(intakes)).toBe(15);
  });
});

describe("getWeeklyAdherence", () => {
  it("caps the current week's totalDays at days elapsed so far", () => {
    const wednesday = new Date(2026, 10, 18); // Wed, week is Mon 16 - Sun 22
    const weeks = getWeeklyAdherence([], 1, "monday", wednesday);

    expect(weeks).toHaveLength(1);
    expect(weeks[0].totalDays).toBe(3); // Mon, Tue, Wed
  });

  it("counts a full prior week as 7 days", () => {
    const wednesday = new Date(2026, 10, 18);
    const weeks = getWeeklyAdherence([], 2, "monday", wednesday);

    expect(weeks[0].totalDays).toBe(7); // previous week, fully elapsed
    expect(weeks[1].totalDays).toBe(3); // current (partial) week
  });

  it("computes percentage from taken vs elapsed days", () => {
    const wednesday = new Date(2026, 10, 18);
    const intakes = [intakeFor(new Date(2026, 10, 16)), intakeFor(new Date(2026, 10, 17))];
    const weeks = getWeeklyAdherence(intakes, 1, "monday", wednesday);

    expect(weeks[0].takenDays).toBe(2);
    expect(weeks[0].totalDays).toBe(3);
    expect(weeks[0].percentage).toBeCloseTo(2 / 3);
  });

  it("returns weeks oldest-first", () => {
    const wednesday = new Date(2026, 10, 18);
    const weeks = getWeeklyAdherence([], 3, "monday", wednesday);

    expect(weeks).toHaveLength(3);
    expect(weeks[0].weekStart).toBe("2026-11-02");
    expect(weeks[1].weekStart).toBe("2026-11-09");
    expect(weeks[2].weekStart).toBe("2026-11-16");
  });
});

describe("groupIntakesByMonth", () => {
  it("returns an empty array for no intakes", () => {
    expect(groupIntakesByMonth([])).toEqual([]);
  });

  it("groups intakes by month, most recent month first", () => {
    const intakes = [
      intakeFor(new Date(2026, 9, 15)), // Oct
      intakeFor(new Date(2026, 10, 1)), // Nov
      intakeFor(new Date(2026, 10, 2)), // Nov
    ];
    const groups = groupIntakesByMonth(intakes);

    expect(groups).toHaveLength(2);
    expect(groups[0].label).toBe("November 2026");
    expect(groups[0].totalDays).toBe(2);
    expect(groups[1].label).toBe("Oktober 2026");
    expect(groups[1].totalDays).toBe(1);
  });

  it("counts totalDays as unique dates, not entry count (multi-dose days)", () => {
    const first = intakeFor(new Date(2026, 10, 1), 5);
    const second = { ...intakeFor(new Date(2026, 10, 1), 5), takenAt: first.takenAt + 1 };
    const groups = groupIntakesByMonth([first, second]);

    expect(groups[0].totalDays).toBe(1);
    expect(groups[0].totalGrams).toBe(10);
    expect(groups[0].intakes).toHaveLength(2);
  });

  it("sums totalGrams and sorts intakes within a month newest-first", () => {
    const earlier = intakeFor(new Date(2026, 10, 1), 5);
    const later = intakeFor(new Date(2026, 10, 2), 10);
    const groups = groupIntakesByMonth([earlier, later]);

    expect(groups[0].totalGrams).toBe(15);
    expect(groups[0].intakes[0].date).toBe(later.date);
    expect(groups[0].intakes[1].date).toBe(earlier.date);
  });
});

describe("getMonthGrid", () => {
  it("includes leading/trailing days from adjacent months to fill full weeks", () => {
    // November 2026: Nov 1 is a Sunday, Nov 30 is a Monday.
    const grid = getMonthGrid([], 2026, 10, "monday");

    expect(grid.length % 7).toBe(0);
    expect(grid[0].inMonth).toBe(false); // leading day from October
    expect(grid[grid.length - 1].inMonth).toBe(false); // trailing day from December
  });

  it("marks inMonth correctly for the requested month", () => {
    const grid = getMonthGrid([], 2026, 10, "monday");
    const novemberDays = grid.filter((day) => day.inMonth);

    expect(novemberDays).toHaveLength(30);
    expect(novemberDays[0].day).toBe(1);
    expect(novemberDays[novemberDays.length - 1].day).toBe(30);
  });

  it("marks taken days based on the intakes list", () => {
    const intakes = [intakeFor(new Date(2026, 10, 5))];
    const grid = getMonthGrid(intakes, 2026, 10, "monday");

    const nov5 = grid.find((day) => day.dateKey === "2026-11-05");
    const nov6 = grid.find((day) => day.dateKey === "2026-11-06");
    expect(nov5?.taken).toBe(true);
    expect(nov6?.taken).toBe(false);
  });
});
