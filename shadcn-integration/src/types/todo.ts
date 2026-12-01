import type { Priority } from "@/schemas/todo";

export interface Todo {
  id: number;
  title: string;
  completed: boolean;
  dueDate: string;
  priority: Priority;
  tags: string[];
}

/** Everything the form provides; the hook adds id + completed. */
export type NewTodo = Omit<Todo, "id" | "completed">;

export type TodoFilter = "all" | "active" | "completed";
