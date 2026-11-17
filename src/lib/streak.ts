export interface Intake {
  date: string; // YYYY-MM-DD, local device time
  doseGrams: number;
  takenAt: number;
}

export function toDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function calculateStreak(intakes: Intake[], today: Date = new Date()): number {
  const takenDates = new Set(intakes.map((intake) => intake.date));

  const cursor = new Date(today);
  if (!takenDates.has(toDateKey(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
  }

  let streak = 0;
  while (takenDates.has(toDateKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return streak;
}
