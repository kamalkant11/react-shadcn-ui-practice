import type { Priority } from "@/schemas/todo";

export const priorityConfig = {
  low: { label: "Low", variant: "secondary" },
  medium: { label: "Medium", variant: "secondary" },
  high: { label: "High", variant: "destructive" },
} as const satisfies Record<
  Priority,
  { label: string; variant: "secondary" | "default" | "destructive" }
>;

export function formatDueDate(value: string) {
  const date = new Date(`${value}T00:00:00`);

  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}
