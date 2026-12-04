import { create } from "zustand";

import type { PriorityFilter } from "@/lib/taskView";

/**
 * Client-side UI state for the tasks view.
 *
 * This store deliberately does not hold todos. Server data stays in
 * TanStack Query; this store only holds the user's view choices.
 */
interface TaskViewState {
  searchQuery: string;
  priority: PriorityFilter;
  setSearchQuery: (value: string) => void;
  setPriority: (priority: PriorityFilter) => void;
}

export const useTaskViewStore = create<TaskViewState>()((set) => ({
  searchQuery: "",
  priority: "all",

  // `set` merges the partial object into the current state, so future
  // fields (sortBy, selectedIds) will not be erased.
  setSearchQuery: (value) => set({ searchQuery: value }),
  setPriority: (priority) => set({ priority }),
}));
