import { z } from "zod";

/** Tags come from the UI as one comma-separated string. */
export function parseTags(value: string): string[] {
  return value
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);
}

const today = () => new Date().toISOString().slice(0, 10);

export const todoFormSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Title is required.")
    .max(100, "Title must be 100 characters or less."),

  description: z
    .string()
    .trim()
    .max(500, "Description must be 500 characters or less.")
    .optional(),

  // Optional: empty string is allowed; if filled, it must be a real date
  // and cannot be earlier than today.
  dueDate: z
    .string()
    .optional()
    .refine((value) => !value || !Number.isNaN(new Date(value).getTime()), {
      message: "Enter a valid date.",
    })
    .refine((value) => !value || value >= today(), {
      message: "Due date cannot be in the past.",
    }),

  // Must be exactly one of these three strings.
  priority: z.enum(["low", "medium", "high"]),

  // Still a string here; we parse it into string[] only on submit.
  tags: z
    .string()
    .refine((value) => parseTags(value).length <= 5, {
      message: "Use at most 5 tags.",
    })
    .refine((value) => parseTags(value).every((tag) => tag.length <= 20), {
      message: "Each tag must be 20 characters or less.",
    }),
});

export type TodoFormValues = z.infer<typeof todoFormSchema>;
export type Priority = z.infer<typeof todoFormSchema>["priority"];
