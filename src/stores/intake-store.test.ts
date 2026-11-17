import { useIntakeStore } from "./intake-store";

beforeEach(() => {
  useIntakeStore.getState().clearAll();
});

describe("useIntakeStore", () => {
  it("starts with no intakes", () => {
    expect(useIntakeStore.getState().intakes).toEqual([]);
    expect(useIntakeStore.getState().isTakenToday()).toBe(false);
  });

  it("marks today as taken with the given dose", () => {
    useIntakeStore.getState().markTakenToday(5);

    const state = useIntakeStore.getState();
    expect(state.intakes).toHaveLength(1);
    expect(state.intakes[0].doseGrams).toBe(5);
    expect(state.isTakenToday()).toBe(true);
  });

  it("does not add a second entry for the same day", () => {
    useIntakeStore.getState().markTakenToday(5);
    useIntakeStore.getState().markTakenToday(10);

    const state = useIntakeStore.getState();
    expect(state.intakes).toHaveLength(1);
    expect(state.intakes[0].doseGrams).toBe(5);
  });

  it("deletes an intake by date", () => {
    useIntakeStore.getState().markTakenToday(5);
    const [intake] = useIntakeStore.getState().intakes;

    useIntakeStore.getState().deleteIntake(intake.date);

    const state = useIntakeStore.getState();
    expect(state.intakes).toHaveLength(0);
    expect(state.isTakenToday()).toBe(false);
  });

  it("deleting a date with no matching intake is a no-op", () => {
    useIntakeStore.getState().markTakenToday(5);
    useIntakeStore.getState().deleteIntake("1999-01-01");

    expect(useIntakeStore.getState().intakes).toHaveLength(1);
  });

  it("allows marking taken again after deleting today's entry", () => {
    useIntakeStore.getState().markTakenToday(5);
    const [intake] = useIntakeStore.getState().intakes;
    useIntakeStore.getState().deleteIntake(intake.date);

    useIntakeStore.getState().markTakenToday(8);

    const state = useIntakeStore.getState();
    expect(state.intakes).toHaveLength(1);
    expect(state.intakes[0].doseGrams).toBe(8);
  });

  it("clears all intakes", () => {
    useIntakeStore.getState().markTakenToday(5);
    useIntakeStore.getState().clearAll();

    expect(useIntakeStore.getState().intakes).toEqual([]);
  });

  it("getStreak reflects the current intakes", () => {
    expect(useIntakeStore.getState().getStreak()).toBe(0);

    useIntakeStore.getState().markTakenToday(5);

    expect(useIntakeStore.getState().getStreak()).toBe(1);
  });
});
