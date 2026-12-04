import type { Priority } from "@/schemas/todo";
import type { Todo } from "@/types/todo";

export type PriorityFilter = Priority | "all";
export type SortBy = "dueDate" | "priority" | "title";

export interface TaskFilters {
  searchQuery: string;
  priority: PriorityFilter;
}

const priorityRank: Record<Priority, number> = {
  high: 0,
  medium: 1,
  low: 2,
};

/** Soonest due date first; tasks without a date go to the end. */
function compareByDueDate(a: Todo, b: Todo): number {
  if (!a.dueDate && !b.dueDate) {
    return a.title.localeCompare(b.title);
  }

  if (!a.dueDate) return 1;
  if (!b.dueDate) return -1;

  // ISO dates (YYYY-MM-DD) can be compared as plain strings.
  return a.dueDate.localeCompare(b.dueDate) || a.title.localeCompare(b.title);
}

function compareByPriority(a: Todo, b: Todo): number {
  // A missing priority is treated as the least urgent value.
  const aRank = priorityRank[a.priority] ?? Number.MAX_SAFE_INTEGER;
  const bRank = priorityRank[b.priority] ?? Number.MAX_SAFE_INTEGER;

  return aRank - bRank || compareByDueDate(a, b);
}

/**
 * Returns a new sorted array. It never mutates the array from React Query's
 * cache, which is why we copy with `[...todos]` before calling `.sort()`.
 */
export function sortTasks(todos: Todo[], sortBy: SortBy): Todo[] {
  const sorted = [...todos];

  sorted.sort((a, b) => {
    if (sortBy === "priority") return compareByPriority(a, b);
    if (sortBy === "title") return a.title.localeCompare(b.title);
    return compareByDueDate(a, b);
  });

  return sorted;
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
