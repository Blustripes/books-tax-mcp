// IRS rule: a deadline on a Saturday, Sunday or legal holiday in DC moves to the next business day.

function nthWeekday(year: number, month: number, weekday: number, n: number): Date {
  const d = new Date(Date.UTC(year, month, 1));
  const shift = (weekday - d.getUTCDay() + 7) % 7;
  return new Date(Date.UTC(year, month, 1 + shift + (n - 1) * 7));
}
function lastWeekday(year: number, month: number, weekday: number): Date {
  const d = new Date(Date.UTC(year, month + 1, 0));
  const shift = (d.getUTCDay() - weekday + 7) % 7;
  return new Date(Date.UTC(year, month + 1, -shift));
}
// Observed date for fixed holidays (Sat -> Fri, Sun -> Mon)
function observed(year: number, month: number, day: number): Date {
  const d = new Date(Date.UTC(year, month, day));
  if (d.getUTCDay() === 6) return new Date(Date.UTC(year, month, day - 1));
  if (d.getUTCDay() === 0) return new Date(Date.UTC(year, month, day + 1));
  return d;
}

const key = (d: Date) => d.toISOString().slice(0, 10);

function holidays(year: number): Set<string> {
  return new Set(
    [
      observed(year, 0, 1),
      nthWeekday(year, 0, 1, 3), // MLK
      nthWeekday(year, 1, 1, 3), // Presidents
      observed(year, 3, 16), // DC Emancipation Day
      lastWeekday(year, 4, 1), // Memorial
      observed(year, 5, 19), // Juneteenth
      observed(year, 6, 4),
      nthWeekday(year, 8, 1, 1), // Labor
      nthWeekday(year, 9, 1, 2), // Columbus
      observed(year, 10, 11), // Veterans
      nthWeekday(year, 10, 4, 4), // Thanksgiving
      observed(year, 11, 25),
    ].map(key),
  );
}

export function dueDate(year: number, month: number, day: number): Date {
  let d = new Date(Date.UTC(year, month, day));
  for (;;) {
    const dow = d.getUTCDay();
    if (dow !== 0 && dow !== 6 && !holidays(d.getUTCFullYear()).has(key(d))) return d;
    d = new Date(d.getTime() + 86400000);
  }
}

export function fmt(d: Date): string {
  return d.toLocaleDateString("en-US", { weekday: "short", year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });
}
