import { RotateCcw, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { PriorityFilter, SortBy } from "@/lib/taskView";
import { useTaskViewStore } from "@/stores/taskViewStore";

const priorityOptions: ReadonlyArray<{
  value: PriorityFilter;
  label: string;
}> = [
  { value: "all", label: "All priorities" },
  { value: "high", label: "High" },
  { value: "medium", label: "Medium" },
  { value: "low", label: "Low" },
];

const sortOptions: ReadonlyArray<{ value: SortBy; label: string }> = [
  { value: "dueDate", label: "Due date" },
  { value: "priority", label: "Priority" },
  { value: "title", label: "Title" },
];

const TaskFilterBar = () => {
  // Separate selectors: this component subscribes only to the filter
  // values and the stable actions, not to the whole store.
  const searchQuery = useTaskViewStore((state) => state.searchQuery);
  const setSearchQuery = useTaskViewStore((state) => state.setSearchQuery);
  const priority = useTaskViewStore((state) => state.priority);
  const setPriority = useTaskViewStore((state) => state.setPriority);
  const sortBy = useTaskViewStore((state) => state.sortBy);
  const setSortBy = useTaskViewStore((state) => state.setSortBy);
  const resetFilters = useTaskViewStore((state) => state.resetFilters);

  const hasActiveFilters =
    searchQuery.trim() !== "" || priority !== "all";

  return (
    <div className="flex flex-col gap-2">
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search
            aria-hidden
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <label htmlFor="task-search" className="sr-only">
            Search tasks
          </label>
          <Input
            id="task-search"
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search tasks..."
            autoComplete="off"
            className="h-10 pl-9"
          />
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={resetFilters}
          disabled={!hasActiveFilters}
          aria-label="Reset filters"
          title="Reset filters"
          className="h-10 shrink-0 px-3"
        >
          <RotateCcw className="size-4" />
          <span className="hidden sm:inline">Reset</span>
        </Button>
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        <div className="space-y-1">
          <label
            htmlFor="priority-filter"
            className="text-xs font-medium text-muted-foreground"
          >
            Priority
          </label>
          <Select
            name="priority-filter"
            value={priority}
            onValueChange={(value) => setPriority(value as PriorityFilter)}
            items={priorityOptions}
          >
            <SelectTrigger id="priority-filter" className="h-10 w-full">
              <SelectValue placeholder="All priorities" />
            </SelectTrigger>
            <SelectContent>
              {priorityOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1">
          <label
            htmlFor="sort-filter"
            className="text-xs font-medium text-muted-foreground"
          >
            Sort by
          </label>
          <Select
            name="sort-filter"
            value={sortBy}
            onValueChange={(value) => setSortBy(value as SortBy)}
            items={sortOptions}
          >
            <SelectTrigger id="sort-filter" className="h-10 w-full">
              <SelectValue placeholder="Due date" />
            </SelectTrigger>
            <SelectContent>
              {sortOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
};

export default TaskFilterBar;
