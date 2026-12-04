import type { Priority } from "@/schemas/todo";
import type { Todo } from "@/types/todo";

export type PriorityFilter = Priority | "all";

export interface TaskFilters {
  searchQuery: string;
  priority: PriorityFilter;
}

/**
 * Pure function: given todos and the user's filters, return the matching
 * todos. It does not touch React, Zustand, or the server, which makes it
 * easy to reason about and eventually test.
 */
export function filterTasks(
  todos: Todo[],
  { searchQuery, priority }: TaskFilters,
): Todo[] {
  const query = searchQuery.trim().toLowerCase();

  return todos.filter((todo) => {
    const matchesPriority = priority === "all" || todo.priority === priority;

    if (!matchesPriority) return false;
    if (!query) return true;

    // Search the fields a user would expect: title, description, and tags.
    const searchableText = [
      todo.title,
      todo.description ?? "",
      ...(todo.tags ?? []),
    ]
      .join(" ")
      .toLowerCase();

    return searchableText.includes(query);
  });
}
