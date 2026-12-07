import { ListChecks, Plus, RotateCcw, Trash2, X } from "lucide-react";
import { useEffect, useMemo } from "react";
import { Link } from "react-router";

import BulkActionBar from "@/components/todo/BulkActionBar";
import TaskFilterBar from "@/components/todo/TaskFilterBar";
import TodoList from "@/components/todo/TodoList";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useTodos } from "@/hooks/useTodos";
import { filterTasks, sortTasks } from "@/lib/taskView";
import { useTaskViewStore } from "@/stores/taskViewStore";

const TasksPage = () => {
  const {
    todos,
    loading,
    error,
    deleteTodo,
    toggleTodo,
    clearCompleted,
    bulkComplete,
    bulkActivate,
    bulkDelete,
    bulkUpdating,
    bulkDeleting,
    bulkError,
  } = useTodos();

  // The page needs the filters, so it subscribes to them now.
  // Unlike Step 1, this page must re-render when they change.
  const searchQuery = useTaskViewStore((state) => state.searchQuery);
  const priority = useTaskViewStore((state) => state.priority);
  const sortBy = useTaskViewStore((state) => state.sortBy);
  const resetFilters = useTaskViewStore((state) => state.resetFilters);

  // Bulk selection state. The bar reads the setter actions itself, but
  // the page needs these to render the header and the two lists.
  const isSelecting = useTaskViewStore((state) => state.isSelecting);
  const startSelecting = useTaskViewStore((state) => state.startSelecting);
  const stopSelecting = useTaskViewStore((state) => state.stopSelecting);
  const selectedIds = useTaskViewStore((state) => state.selectedIds);
  const toggleSelected = useTaskViewStore((state) => state.toggleSelected);

  // Leaving the page exits select mode, so returning later never restores
  // a stale selection. The effect body is empty; the cleanup does the work.
  useEffect(() => stopSelecting, [stopSelecting]);

  // Derived state: never stored. Filter first, then sort the result.
  const visibleTodos = useMemo(
    () => sortTasks(filterTasks(todos, { searchQuery, priority }), sortBy),
    [todos, searchQuery, priority, sortBy],
  );

  const activeTodos = visibleTodos.filter((todo) => !todo.completed);
  const completedTodos = visibleTodos.filter((todo) => todo.completed);
  const hasActiveFilters = searchQuery.trim() !== "" || priority !== "all";

  return (
    <main
      className={`relative min-h-[calc(100svh-3.25rem)] overflow-hidden bg-background px-4 pt-6 text-foreground ${
        isSelecting ? "pb-44" : "pb-8"
      }`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-linear-to-b from-secondary/30 via-secondary/10 to-transparent"
      />

      <div className="relative mx-auto flex w-full max-w-xl flex-col gap-5">
        <header className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-xl font-bold tracking-tight sm:text-2xl">
              All tasks
            </h1>
            <p className="text-sm text-muted-foreground">
              Plan your day, one task at a time.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {isSelecting ? (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={stopSelecting}
                className="shrink-0"
              >
                <X className="size-4" />
                Cancel
              </Button>
            ) : (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={startSelecting}
                disabled={visibleTodos.length === 0}
                className="shrink-0"
              >
                <ListChecks className="size-4" />
                Select
              </Button>
            )}

            <Button
              nativeButton={false}
              render={<Link to="/tasks/new" />}
              className="shrink-0"
            >
              <Plus className="size-4" />
              New task
            </Button>
          </div>
        </header>

        <TaskFilterBar />

        {loading ? (
          <div className="flex flex-col gap-3">
            {[1, 2, 3].map((item) => (
              <div key={item} className="space-y-3 rounded-xl border p-4">
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-8 w-20" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="rounded-xl border border-destructive/30 p-6 text-center">
            <p className="text-sm text-destructive">{error}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Something went wrong. Please try again.
            </p>
          </div>
        ) : todos.length === 0 ? (
          <div className="rounded-xl border border-dashed p-8 text-center">
            <p className="text-sm text-muted-foreground">
              No tasks yet. Create your first one.
            </p>
          </div>
        ) : visibleTodos.length === 0 ? (
          <div className="rounded-xl border border-dashed p-8 text-center">
            <p className="text-sm text-muted-foreground">
              No tasks match your search and priority.
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Try a different search term or priority.
            </p>
            {hasActiveFilters && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={resetFilters}
                className="mt-3"
              >
                <RotateCcw className="size-3.5" />
                Reset filters
              </Button>
            )}
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            <p className="text-xs text-muted-foreground">
              Showing {visibleTodos.length} of {todos.length} tasks
            </p>

            <section className="space-y-2">
              <h2 className="text-sm font-semibold">
                Active{" "}
                <span className="font-normal text-muted-foreground">
                  ({activeTodos.length})
                </span>
              </h2>

              {activeTodos.length === 0 ? (
                <p className="rounded-xl border border-dashed p-4 text-center text-sm text-muted-foreground">
                  {hasActiveFilters
                    ? "No active tasks match your filters."
                    : "No active tasks. You're all caught up."}
                </p>
              ) : (
                <TodoList
                  todos={activeTodos}
                  onDeleteTodo={deleteTodo}
                  onToggleTodo={toggleTodo}
                  selectable={isSelecting}
                  selectedIds={selectedIds}
                  onSelectTodo={toggleSelected}
                />
              )}
            </section>

            <section className="space-y-2">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-sm font-semibold">
                  Completed{" "}
                  <span className="font-normal text-muted-foreground">
                    ({completedTodos.length})
                  </span>
                </h2>

                {completedTodos.length > 0 && !isSelecting && (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={clearCompleted}
                    className="text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="size-3.5" />
                    Clear all completed
                  </Button>
                )}
              </div>

              {completedTodos.length === 0 ? (
                <p className="rounded-xl border border-dashed p-4 text-center text-sm text-muted-foreground">
                  {hasActiveFilters
                    ? "No completed tasks match your filters."
                    : "Nothing completed yet."}
                </p>
              ) : (
                <TodoList
                  todos={completedTodos}
                  onDeleteTodo={deleteTodo}
                  onToggleTodo={toggleTodo}
                  selectable={isSelecting}
                  selectedIds={selectedIds}
                  onSelectTodo={toggleSelected}
                />
              )}
            </section>
          </div>
        )}
      </div>

      {isSelecting && (
        <BulkActionBar
          visibleTodos={visibleTodos}
          onComplete={bulkComplete}
          onActivate={bulkActivate}
          onDelete={bulkDelete}
          updating={bulkUpdating}
          deleting={bulkDeleting}
          error={bulkError}
        />
      )}
    </main>
  );
};

export default TasksPage;
