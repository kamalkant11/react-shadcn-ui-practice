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
  isSelecting: boolean;
  selectedIds: string[];

  setSearchQuery: (value: string) => void;
  setPriority: (priority: PriorityFilter) => void;
  setSortBy: (sortBy: SortBy) => void;
  resetFilters: () => void;

  startSelecting: () => void;
  stopSelecting: () => void;
  toggleSelected: (id: string) => void;
  setSelection: (ids: string[]) => void;
  clearSelection: () => void;
}

export const useTaskViewStore = create<TaskViewState>()((set) => ({
  searchQuery: "",
  priority: "all",
  sortBy: "dueDate",
  isSelecting: false,
  selectedIds: [],
  setSearchQuery: (value) => set({ searchQuery: value, selectedIds: [] }),
  setPriority: (priority) => set({ priority, selectedIds: [] }),
  setSortBy: (sortBy) => set({ sortBy }),

  resetFilters: () =>
    set({ searchQuery: "", priority: "all", selectedIds: [] }),

  startSelecting: () => set({ isSelecting: true, selectedIds: [] }),
  stopSelecting: () => set({ isSelecting: false, selectedIds: [] }),

  // Zustand actions receive the previous state, so we can build a new
  // array without mutating the old one.
  toggleSelected: (id) =>
    set((state) => ({
      selectedIds: state.selectedIds.includes(id)
        ? state.selectedIds.filter((selectedId) => selectedId !== id)
        : [...state.selectedIds, id],
    })),

  setSelection: (ids) => set({ selectedIds: ids }),
  clearSelection: () => set({ selectedIds: [] }),
}));
