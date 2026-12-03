import { ListTodo } from "lucide-react";

import TodoForm from "@/components/todo/TodoForm";
import TodoList from "@/components/todo/TodoList";
import { Button } from "@/components/ui/button";
import { useTodos } from "@/hooks/useTodos";
import type { TodoFilter } from "@/types/todo";
import { Skeleton } from "@/components/ui/skeleton";

const TodoPage = () => {
  const {
    todos,
    loading,
    error,
    filter,
    setFilter,
    totalCount,
    activeCount,
    completedCount,
    addTodo,
    deleteTodo,
    toggleTodo,
    clearCompleted,
  } = useTodos();

  const filterTabs: { key: TodoFilter; label: string }[] = [
    { key: "all", label: `All (${totalCount})` },
    { key: "active", label: `Active (${activeCount})` },
    { key: "completed", label: `Completed (${completedCount})` },
  ];

  return (
    <main className="relative min-h-screen overflow-hidden bg-background px-4 pb-6 text-foreground">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-linear-to-b from-secondary/30 via-secondary/10 to-transparent"
      />

      <div className="relative mx-auto flex w-full max-w-xl flex-col gap-4 pt-4 sm:pt-6">
        <header className="flex items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-xl font-bold tracking-tight sm:text-2xl">
              My Daily Tasks
            </h1>
            <p className="text-sm text-muted-foreground">
              Plan your day, one task at a time.
            </p>
          </div>
          <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/15">
            <ListTodo className="size-4" />
          </div>
        </header>

        <TodoForm addTodo={addTodo} />

        {totalCount > 0 && (
          <div className="flex w-full flex-col gap-2 rounded-xl border bg-card p-2 shadow-sm sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-1">
              {filterTabs.map((tab) => (
                <Button
                  key={tab.key}
                  size="sm"
                  variant={filter === tab.key ? "default" : "ghost"}
                  onClick={() => setFilter(tab.key)}
                >
                  {tab.label}
                </Button>
              ))}
            </div>

            {completedCount > 0 && (
              <Button
                size="sm"
                variant="ghost"
                onClick={clearCompleted}
                className="text-muted-foreground hover:text-destructive"
              >
                Clear completed
              </Button>
            )}
          </div>
        )}

        {loading ? (
          <div className="flex flex-col gap-3">
            {[1, 2, 3].map((item) => (
              <div key={item} className="rounded-xl border p-4 space-y-3">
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
              Something went wrong. Please try again
            </p>
          </div>
        ) : todos.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted-foreground">
            No {filter} tasks right now.
          </p>
        ) : (
          <TodoList
            todos={todos}
            onDeleteTodo={deleteTodo}
            onToggleTodo={toggleTodo}
          />
        )}
      </div>
    </main>
  );
};

export default TodoPage;
