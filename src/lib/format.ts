export function formatShortDate(iso: string): string {
  return new Intl.DateTimeFormat("es-CL", {
    day: "numeric",
    month: "short",
  }).format(new Date(iso));
}

export function formatReputation(value: number): string {
  return value.toFixed(1).replace(".", ",");
}
