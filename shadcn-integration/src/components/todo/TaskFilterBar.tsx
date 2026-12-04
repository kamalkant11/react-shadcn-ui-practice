import { Search } from "lucide-react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import type { PriorityFilter } from "@/lib/taskView";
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

const TaskFilterBar = () => {
  // Separate selectors: this component subscribes only to the filter
  // values and the stable actions, not to the whole store.
  const searchQuery = useTaskViewStore((state) => state.searchQuery);
  const setSearchQuery = useTaskViewStore((state) => state.setSearchQuery);
  const priority = useTaskViewStore((state) => state.priority);
  const setPriority = useTaskViewStore((state) => state.setPriority);

  return (
    <div className="flex flex-col gap-2 sm:flex-row">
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

      <div>
        <label htmlFor="priority-filter" className="sr-only">
          Filter by priority
        </label>
        <Select
          name="priority-filter"
          value={priority}
          onValueChange={(value) => setPriority(value as PriorityFilter)}
          items={priorityOptions}
        >
          <SelectTrigger id="priority-filter" className="h-10 w-full sm:w-44">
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
    </div>
  );
};

export default TaskFilterBar;
