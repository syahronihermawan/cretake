import { calculateStreak, Intake, toDateKey } from "./streak";

function intakeFor(date: Date): Intake {
  return { date: toDateKey(date), doseGrams: 5, takenAt: date.getTime() };
}

function daysAgo(today: Date, days: number): Date {
  const date = new Date(today);
  date.setDate(date.getDate() - days);
  return date;
}

describe("toDateKey", () => {
  it("pads single-digit month and day", () => {
    expect(toDateKey(new Date(2026, 0, 5))).toBe("2026-01-05");
  });

  it("formats double-digit month and day", () => {
    expect(toDateKey(new Date(2026, 10, 23))).toBe("2026-11-23");
  });
});

describe("calculateStreak", () => {
  const today = new Date(2026, 10, 17);

  it("returns 0 for no intakes", () => {
    expect(calculateStreak([], today)).toBe(0);
  });

  it("counts today when today is taken", () => {
    const intakes = [intakeFor(today), intakeFor(daysAgo(today, 1)), intakeFor(daysAgo(today, 2))];
    expect(calculateStreak(intakes, today)).toBe(3);
  });

  it("counts from yesterday when today is not yet taken", () => {
    const intakes = [intakeFor(daysAgo(today, 1)), intakeFor(daysAgo(today, 2))];
    expect(calculateStreak(intakes, today)).toBe(2);
  });

  it("returns 0 when today and yesterday are both missing", () => {
    const intakes = [intakeFor(daysAgo(today, 2))];
    expect(calculateStreak(intakes, today)).toBe(0);
  });

  it("stops counting at a gap in the middle", () => {
    const intakes = [
      intakeFor(today),
      intakeFor(daysAgo(today, 1)),
      // gap at 2 days ago
      intakeFor(daysAgo(today, 3)),
    ];
    expect(calculateStreak(intakes, today)).toBe(2);
  });

  it("counts correctly across a month boundary", () => {
    const firstOfMonth = new Date(2026, 10, 1);
    const intakes = [intakeFor(firstOfMonth), intakeFor(daysAgo(firstOfMonth, 1))];
    expect(calculateStreak(intakes, firstOfMonth)).toBe(2);
  });
});
