import { useIntakeStore } from "./intake-store";

beforeEach(() => {
  useIntakeStore.getState().clearAll();
});

describe("useIntakeStore", () => {
  it("starts with no intakes", () => {
    expect(useIntakeStore.getState().intakes).toEqual([]);
    expect(useIntakeStore.getState().isTakenToday()).toBe(false);
  });

  it("adds today's dose", () => {
    useIntakeStore.getState().addDose(5);

    const state = useIntakeStore.getState();
    expect(state.intakes).toHaveLength(1);
    expect(state.intakes[0].doseGrams).toBe(5);
    expect(state.isTakenToday()).toBe(true);
  });

  it("allows multiple doses on the same day (loading phase)", () => {
    useIntakeStore.getState().addDose(5);
    useIntakeStore.getState().addDose(5);
    useIntakeStore.getState().addDose(10);

    const state = useIntakeStore.getState();
    expect(state.intakes).toHaveLength(3);
    expect(state.intakes.reduce((sum, intake) => sum + intake.doseGrams, 0)).toBe(20);
    expect(state.isTakenToday()).toBe(true);
  });

  it("deletes all intakes for a date", () => {
    useIntakeStore.getState().addDose(5);
    const [intake] = useIntakeStore.getState().intakes;

    useIntakeStore.getState().deleteIntake(intake.date);

    const state = useIntakeStore.getState();
    expect(state.intakes).toHaveLength(0);
    expect(state.isTakenToday()).toBe(false);
  });

  it("deleting a date with no matching intake is a no-op", () => {
    useIntakeStore.getState().addDose(5);
    useIntakeStore.getState().deleteIntake("1999-01-01");

    expect(useIntakeStore.getState().intakes).toHaveLength(1);
  });

  it("deleteByTakenAt removes only the matching entry, even on a shared date", () => {
    useIntakeStore.getState().addDose(5);
    useIntakeStore.getState().addDose(10);
    const [first, second] = useIntakeStore.getState().intakes;

    useIntakeStore.getState().deleteByTakenAt(first.takenAt);

    const state = useIntakeStore.getState();
    expect(state.intakes).toHaveLength(1);
    expect(state.intakes[0].takenAt).toBe(second.takenAt);
  });

  it("deleteByTakenAt with no match is a no-op", () => {
    useIntakeStore.getState().addDose(5);

    useIntakeStore.getState().deleteByTakenAt(123456789);

    expect(useIntakeStore.getState().intakes).toHaveLength(1);
  });

  it("allows adding a dose again after deleting today's entries", () => {
    useIntakeStore.getState().addDose(5);
    const [intake] = useIntakeStore.getState().intakes;
    useIntakeStore.getState().deleteIntake(intake.date);

    useIntakeStore.getState().addDose(8);

    const state = useIntakeStore.getState();
    expect(state.intakes).toHaveLength(1);
    expect(state.intakes[0].doseGrams).toBe(8);
  });

  it("updateDose changes the dose for the entry matching takenAt", () => {
    useIntakeStore.getState().addDose(5);
    const [intake] = useIntakeStore.getState().intakes;

    useIntakeStore.getState().updateDose(intake.takenAt, 10);

    expect(useIntakeStore.getState().intakes[0].doseGrams).toBe(10);
    expect(useIntakeStore.getState().intakes[0].date).toBe(intake.date);
    expect(useIntakeStore.getState().intakes[0].takenAt).toBe(intake.takenAt);
  });

  it("updateDose is a no-op when takenAt has no match", () => {
    useIntakeStore.getState().addDose(5);

    useIntakeStore.getState().updateDose(123456789, 20);

    expect(useIntakeStore.getState().intakes).toHaveLength(1);
    expect(useIntakeStore.getState().intakes[0].doseGrams).toBe(5);
  });

  it("updateDose only affects the entry with the matching takenAt, even on a shared date", () => {
    useIntakeStore.getState().addDose(5);
    useIntakeStore.getState().addDose(5);
    const [first, second] = useIntakeStore.getState().intakes;

    useIntakeStore.getState().updateDose(first.takenAt, 15);

    const state = useIntakeStore.getState();
    expect(state.intakes.find((i) => i.takenAt === first.takenAt)?.doseGrams).toBe(15);
    expect(state.intakes.find((i) => i.takenAt === second.takenAt)?.doseGrams).toBe(5);
  });

  it("replaceAll overwrites existing intakes entirely", () => {
    useIntakeStore.getState().addDose(5);
    const imported = [
      { date: "2026-01-01", doseGrams: 8, takenAt: 1 },
      { date: "2026-01-02", doseGrams: 8, takenAt: 2 },
    ];

    useIntakeStore.getState().replaceAll(imported);

    expect(useIntakeStore.getState().intakes).toEqual(imported);
  });

  it("clears all intakes", () => {
    useIntakeStore.getState().addDose(5);
    useIntakeStore.getState().clearAll();

    expect(useIntakeStore.getState().intakes).toEqual([]);
  });

  it("getStreak reflects the current intakes", () => {
    expect(useIntakeStore.getState().getStreak()).toBe(0);

    useIntakeStore.getState().addDose(5);

    expect(useIntakeStore.getState().getStreak()).toBe(1);
  });

  it("getStreak counts a multi-dose day only once", () => {
    useIntakeStore.getState().addDose(5);
    useIntakeStore.getState().addDose(5);

    expect(useIntakeStore.getState().getStreak()).toBe(1);
  });

  it("addDoseForDate adds a backfilled entry for a given date", () => {
    useIntakeStore.getState().addDoseForDate("2026-01-05", 5);

    const state = useIntakeStore.getState();
    expect(state.intakes).toHaveLength(1);
    expect(state.intakes[0]).toMatchObject({ date: "2026-01-05", doseGrams: 5 });
  });

  it("addDoseForDate allows multiple backfilled doses on the same date", () => {
    useIntakeStore.getState().addDoseForDate("2026-01-05", 5);
    useIntakeStore.getState().addDoseForDate("2026-01-05", 5);

    const state = useIntakeStore.getState();
    expect(state.intakes).toHaveLength(2);
    expect(state.intakes.every((intake) => intake.date === "2026-01-05")).toBe(true);
    expect(state.intakes[0].takenAt).not.toBe(state.intakes[1].takenAt);
  });

  it("addDoseForDate does not affect entries on other dates", () => {
    useIntakeStore.getState().addDoseForDate("2026-01-04", 5);
    useIntakeStore.getState().addDoseForDate("2026-01-05", 8);

    const state = useIntakeStore.getState();
    expect(state.intakes).toHaveLength(2);
  });
});
