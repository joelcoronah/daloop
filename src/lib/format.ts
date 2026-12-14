export function formatShortDate(iso: string): string {
  return new Intl.DateTimeFormat("es-VE", {
    day: "numeric",
    month: "short",
  }).format(new Date(iso));
}

export function formatReputation(value: number): string {
  return value.toFixed(1).replace(".", ",");
}

function sameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function isYesterday(date: Date, now: Date): boolean {
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  return sameDay(date, yesterday);
}

const timeFormat = new Intl.DateTimeFormat("es-VE", { hour: "numeric", minute: "2-digit" });

/** Hora del mensaje. */
export function formatTime(iso: string): string {
  return timeFormat.format(new Date(iso));
}

/** Para la lista de chats: la hora si es de hoy, "ayer" o la fecha corta. */
export function formatChatTime(iso: string, now = new Date()): string {
  const date = new Date(iso);
  if (sameDay(date, now)) return formatTime(iso);
  if (isYesterday(date, now)) return "ayer";
  return formatShortDate(iso);
}

/** Separador de días dentro del chat. */
export function formatDayLabel(iso: string, now = new Date()): string {
  const date = new Date(iso);
  if (sameDay(date, now)) return "Hoy";
  if (isYesterday(date, now)) return "Ayer";
  return new Intl.DateTimeFormat("es-VE", { weekday: "long", day: "numeric", month: "long" }).format(date);
}
