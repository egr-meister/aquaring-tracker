// Simple, stable date/time helpers. All dates are ISO-like "YYYY-MM-DD"
// and all times are "HH:mm". Everything guards against invalid input.

function pad2(n) {
  const value = Number(n);
  if (!Number.isFinite(value)) return "00";
  return value < 10 ? "0" + value : String(value);
}

// Returns "YYYY-MM-DD" for a given Date (or now).
export function toDateString(date) {
  const d = date instanceof Date && !isNaN(date.getTime()) ? date : new Date();
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

// Returns "HH:mm" for a given Date (or now).
export function toTimeString(date) {
  const d = date instanceof Date && !isNaN(date.getTime()) ? date : new Date();
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
}

export function todayString() {
  return toDateString(new Date());
}

export function nowTimeString() {
  return toTimeString(new Date());
}

export function nowIso() {
  return new Date().toISOString();
}

// Validates a "YYYY-MM-DD" string safely.
export function isValidDateString(value) {
  if (typeof value !== "string") return false;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12) return false;
  if (day < 1 || day > 31) return false;
  const d = new Date(year, month - 1, day);
  return (
    d.getFullYear() === year && d.getMonth() === month - 1 && d.getDate() === day
  );
}

// Safe date string: falls back to today when invalid.
export function safeDateString(value) {
  return isValidDateString(value) ? value : todayString();
}

// Returns the previous day's "YYYY-MM-DD".
export function previousDayString(value) {
  const base = isValidDateString(value) ? value : todayString();
  const parts = base.split("-");
  const d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  if (isNaN(d.getTime())) return todayString();
  d.setDate(d.getDate() - 1);
  return toDateString(d);
}

// Human-friendly label, e.g. "Fri, Jul 3, 2026". Falls back gracefully.
const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function formatDateLabel(value) {
  if (!isValidDateString(value)) return "Unknown date";
  const parts = value.split("-");
  const d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  if (isNaN(d.getTime())) return "Unknown date";
  return `${WEEKDAYS[d.getDay()]}, ${MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
}

// Returns "Today", "Yesterday", or a formatted label relative to today.
export function relativeDateLabel(value) {
  const today = todayString();
  if (value === today) return "Today";
  if (value === previousDayString(today)) return "Yesterday";
  return formatDateLabel(value);
}

// Current hour of day (0-23), used by in-app reminders.
export function currentHour() {
  const h = new Date().getHours();
  return Number.isFinite(h) ? h : 0;
}
