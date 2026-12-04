import { create } from "zustand";

import type { PriorityFilter, SortBy } from "@/lib/taskView";

/**
 * Client-side UI state for the tasks view.
 *
 * This store deliberately does not hold todos. Server data stays in
 * TanStack Query; this store only holds the user's view choices.
 */
interface TaskViewState {
  searchQuery: string;
  priority: PriorityFilter;
  sortBy: SortBy;
  setSearchQuery: (value: string) => void;
  setPriority: (priority: PriorityFilter) => void;
  setSortBy: (sortBy: SortBy) => void;
  resetFilters: () => void;
}

export const useTaskViewStore = create<TaskViewState>()((set) => ({
  searchQuery: "",
  priority: "all",
  sortBy: "dueDate",

  // `set` merges the partial object into the current state, so future
  // fields (selectedIds) will not be erased.
  setSearchQuery: (value) => set({ searchQuery: value }),
  setPriority: (priority) => set({ priority }),
  setSortBy: (sortBy) => set({ sortBy }),

  // Sorting is a display preference, not a filter, so it is left alone.
  resetFilters: () => set({ searchQuery: "", priority: "all" }),
}));
