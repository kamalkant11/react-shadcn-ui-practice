import type { Priority } from "@/schemas/todo";

export interface Todo {
  /** json-server generates string IDs. */
  id: string;
  title: string;
  completed: boolean;
  dueDate: string;
  priority: Priority;
  tags: string[];
}

/** Everything the form provides; the API adds id + completed. */
export type NewTodo = Omit<Todo, "id" | "completed">;

export type TodoFilter = "all" | "active" | "completed";
