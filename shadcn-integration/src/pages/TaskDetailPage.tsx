import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Circle,
  Loader2,
  Pencil,
  SearchX,
  Trash2,
  TriangleAlert,
} from "lucide-react";
import { Link, useNavigate, useParams } from "react-router";
import { cn } from "cn";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useTodo } from "@/hooks/useTodo";
import { formatDueDate, priorityConfig } from "@/lib/todoDisplay";

const TaskDetailPage = () => {
  const { id = "" } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const {
    todo,
    loading,
    error,
    refetch,
    toggleTodo,
    deleteTodo,
    updating,
    deleting,
    actionError,
  } = useTodo(Number(id));

  const backButton = (
    <Button
      nativeButton={false}
      render={<Link to="/tasks" />}
      variant="ghost"
      size="sm"
      className="-ml-2 text-muted-foreground"
    >
      <ArrowLeft className="size-4" />
      Back to tasks
    </Button>
  );

  const handleDelete = () => {
    void deleteTodo(() => navigate("/tasks", { replace: true }));
  };

  if (!id) {
    return (
      <main className="mx-auto flex min-h-[60vh] w-full max-w-xl flex-col items-center justify-center gap-3 px-4 text-center">
        <div className="flex size-11 items-center justify-center rounded-xl bg-muted text-muted-foreground">
          <SearchX className="size-5" />
        </div>
        <h1 className="text-xl font-bold tracking-tight">Task not found</h1>
        <p className="max-w-sm text-sm text-muted-foreground">
          This task could not be found. It may have been deleted.
        </p>
        <Button nativeButton={false} render={<Link to="/tasks" />}>
          <ArrowLeft className="size-4" />
          Back to all tasks
        </Button>
      </main>
    );
  }

  if (loading) {
    return (
      <main className="mx-auto flex w-full max-w-2xl flex-col gap-4 px-4 pb-10 pt-4">
        <div>{backButton}</div>

        <div className="space-y-2">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-8 w-3/4" />
        </div>

        <Skeleton className="h-72 w-full rounded-xl" />
      </main>
    );
  }

  if (error) {
    return (
      <main className="mx-auto flex min-h-[60vh] w-full max-w-xl flex-col items-center justify-center gap-3 px-4 text-center">
        <div className="flex size-11 items-center justify-center rounded-xl bg-destructive/10 text-destructive">
          <TriangleAlert className="size-5" />
        </div>
        <h1 className="text-xl font-bold tracking-tight">
          Could not load this task
        </h1>
        <p className="max-w-sm text-sm text-muted-foreground">{error}</p>
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Button onClick={() => void refetch()}>Try again</Button>
          <Button
            nativeButton={false}
            render={<Link to="/tasks" />}
            variant="outline"
          >
            Back to all tasks
          </Button>
        </div>
      </main>
    );
  }

  if (!todo) {
    return (
      <main className="mx-auto flex min-h-[60vh] w-full max-w-xl flex-col items-center justify-center gap-3 px-4 text-center">
        <div className="flex size-11 items-center justify-center rounded-xl bg-muted text-muted-foreground">
          <SearchX className="size-5" />
        </div>
        <h1 className="text-xl font-bold tracking-tight">Task not found</h1>
        <p className="max-w-sm text-sm text-muted-foreground">
          No task matches the id{" "}
          <span className="font-mono text-foreground">{id}</span>. It may have
          been deleted.
        </p>
        <Button nativeButton={false} render={<Link to="/tasks" />}>
          <ArrowLeft className="size-4" />
          Back to all tasks
        </Button>
      </main>
    );
  }

  const priority = todo.priority ? priorityConfig[todo.priority] : null;
  const tags = todo.tags ?? [];
  const today = new Date().toISOString().slice(0, 10);
  const isOverdue = Boolean(
    todo.dueDate && !todo.completed && todo.dueDate < today,
  );
  const description = todo.description?.trim();

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-4 px-4 pb-10 pt-4">
      <div>{backButton}</div>

      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 space-y-1">
          <p className="text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
            Task details
          </p>
          <h1
            className={cn(
              "text-2xl font-bold tracking-tight wrap-break",
              todo.completed && "text-muted-foreground",
            )}
          >
            {todo.title}
          </h1>
        </div>

        <Badge
          variant={todo.completed ? "secondary" : "default"}
          className="shrink-0 gap-1.5 px-2.5 py-1"
        >
          {todo.completed ? (
            <CheckCircle2 className="size-3.5" />
          ) : (
            <Circle className="size-3.5" />
          )}
          {todo.completed ? "Completed" : "Active"}
        </Badge>
      </header>

      <Card className="overflow-hidden shadow-sm">
        <CardHeader className="border-b bg-muted/20">
          <CardTitle className="text-sm font-semibold">Description</CardTitle>
          {description ? (
            <p className="whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
              {description}
            </p>
          ) : (
            <p className="text-sm text-muted-foreground/70 italic">
              No description provided.
            </p>
          )}
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-lg border bg-muted/20 p-3">
              <p className="text-xs font-medium text-muted-foreground">
                Priority
              </p>
              <div className="mt-1.5">
                {priority ? (
                  <Badge variant={priority.variant}>{priority.label}</Badge>
                ) : (
                  <span className="text-sm text-muted-foreground">
                    No priority
                  </span>
                )}
              </div>
            </div>

            <div className="rounded-lg border bg-muted/20 p-3">
              <p className="text-xs font-medium text-muted-foreground">
                Due date
              </p>
              <div className="mt-1.5">
                {todo.dueDate ? (
                  <Badge
                    variant={isOverdue ? "destructive" : "outline"}
                    className="gap-1.5 font-normal"
                  >
                    <CalendarDays className="size-3" />
                    {isOverdue ? "Overdue" : "Due"}{" "}
                    {formatDueDate(todo.dueDate)}
                  </Badge>
                ) : (
                  <span className="text-sm text-muted-foreground">
                    No due date
                  </span>
                )}
              </div>
            </div>

            <div className="rounded-lg border bg-muted/20 p-3">
              <p className="mb-1.5 text-xs font-medium text-muted-foreground">
                Tags
              </p>
              {tags.length > 0 ? (
                <div className="flex flex-wrap gap-1.5">
                  {tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="font-normal">
                      #{tag}
                    </Badge>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground/80">No tags</p>
              )}
            </div>
          </div>

          {actionError && (
            <p
              role="alert"
              className="rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive"
            >
              {actionError}
            </p>
          )}
        </CardContent>

        <CardFooter className="flex flex-wrap items-center justify-between gap-2 border-t bg-muted/30">
          <Button
            onClick={toggleTodo}
            disabled={updating || deleting}
            className="gap-2"
          >
            {updating ? (
              <Loader2 className="size-4 animate-spin" />
            ) : todo.completed ? (
              <Circle className="size-4" />
            ) : (
              <CheckCircle2 className="size-4" />
            )}
            {updating
              ? "Updating..."
              : todo.completed
                ? "Mark as active"
                : "Mark as complete"}
          </Button>

          <Button
            nativeButton={false}
            render={<Link to={`/task/${todo.id}/edit`} />}
            variant="outline"
            disabled={updating || deleting}
            className="gap-2"
          >
            <Pencil className="size-4" />
            Edit task
          </Button>

          <Button
            variant="outline"
            onClick={handleDelete}
            disabled={deleting || updating}
            className="gap-2 text-destructive hover:bg-destructive/10 hover:text-destructive"
          >
            {deleting ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <Trash2 className="size-4" />
            )}
            {deleting ? "Deleting..." : "Delete task"}
          </Button>
        </CardFooter>
      </Card>
    </main>
  );
};

export default TaskDetailPage;
