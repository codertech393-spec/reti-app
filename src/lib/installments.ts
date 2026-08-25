// Mirrors src/lib/installments.ts on the backend — the backend is the
// source of truth for validation, this is purely for instant UI previews
// so the investor sees numbers before submitting.

const WEEKS_PER_MONTH = 4.345;

export function weeklyPlanOptions(termMonths: number): number[] {
  const maxWeeks = Math.floor(termMonths * WEEKS_PER_MONTH);
  const options: number[] = [];
  for (let weeks = 4; weeks <= maxWeeks; weeks += 2) options.push(weeks);
  return options;
}

export function monthlyPlanOptions(termMonths: number): number[] {
  return [2, 4, 6, 8, 10, 12].filter((months) => months <= termMonths);
}

export interface InstallmentPreviewRow {
  sequence: number;
  dueDate: Date;
  amount: number;
}

export function previewSchedule(
  totalAmount: number,
  frequency: "WEEKLY" | "MONTHLY",
  length: number,
  startDate: Date = new Date()
): InstallmentPreviewRow[] {
  if (!totalAmount || !length) return [];
  const base = Math.floor(totalAmount / length);
  const rows: InstallmentPreviewRow[] = [];
  for (let i = 0; i < length; i++) {
    const dueDate = new Date(startDate);
    if (frequency === "WEEKLY") dueDate.setDate(dueDate.getDate() + i * 7);
    else dueDate.setMonth(dueDate.getMonth() + i);
    const isLast = i === length - 1;
    rows.push({ sequence: i + 1, dueDate, amount: isLast ? totalAmount - base * (length - 1) : base });
  }
  return rows;
}
