import { CalendarDays, Trash2 } from "lucide-react";
import { Link } from "react-router";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { formatDueDate, priorityConfig } from "@/lib/todoDisplay";
import type { Todo } from "@/types/todo";

interface TodoItemProps {
  todo: Todo;
  onDeleteTodo: (id: string) => void;
  onToggleTodo: (id: string) => void;
  /** Select mode: the card toggles selection instead of opening details. */
  selectable?: boolean;
  selected?: boolean;
  onSelectTodo?: (id: string) => void;
}

const TodoItem = ({
  todo,
  onDeleteTodo,
  onToggleTodo,
  selectable = false,
  selected = false,
  onSelectTodo,
}: TodoItemProps) => {
  const priority = todo.priority ? priorityConfig[todo.priority] : null;
  const tags = todo.tags ?? [];
  const today = new Date().toISOString().slice(0, 10);
  const isOverdue = Boolean(
    todo.dueDate && !todo.completed && todo.dueDate < today,
  );

  // Selected cards win over the completed styling so the current choice
  // is always obvious.
  const stateClasses = selectable
    ? selected
      ? "cursor-pointer border-primary bg-primary/5 ring-2 ring-primary/30"
      : "cursor-pointer border-border bg-card hover:border-primary/40"
    : todo.completed
      ? "bg-muted/50 border-primary/40 opacity-75"
      : "bg-card border-border";

  return (
    <Card
      className={`relative flex w-full flex-col gap-3 border-2 px-4 py-4 shadow-lg transition-all duration-200 sm:flex-row sm:items-start sm:justify-between ${stateClasses}`}
      onClick={selectable ? () => onSelectTodo?.(todo.id) : undefined}
    >
      {/* Stretched link: makes the whole card clickable without nesting
          the checkbox and delete button inside an anchor. In select mode
          the card click is used for selection instead. */}
      {!selectable && (
        <Link
          to={`/task/${todo.id}`}
          aria-label={`View details for ${todo.title}`}
          className="absolute inset-0 z-0 rounded-xl focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset focus-visible:outline-none"
        />
      )}

      <div className="min-w-0 space-y-2">
        <CardTitle
          className={`text-lg wrap-break ${
            todo.completed
              ? "text-muted-foreground line-through"
              : "text-card-foreground"
          }`}
        >
          <span
            className={
              selectable ? undefined : "underline-offset-4 group-hover/card:underline"
            }
          >
            {todo.title}
          </span>
        </CardTitle>

        {todo.description?.trim() && (
          <p className="line-clamp-2 text-sm text-muted-foreground">
            {todo.description}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-1.5">
          {priority && (
            <Badge variant={priority.variant}>{priority.label}</Badge>
          )}

          {todo.dueDate && (
            <Badge
              variant={isOverdue ? "destructive" : "outline"}
              className="gap-1.5 font-normal"
            >
              <CalendarDays className="size-3" />
              {isOverdue ? "Overdue" : "Due"} {formatDueDate(todo.dueDate)}
            </Badge>
          )}

          {tags.map((tag) => (
            <Badge key={tag} variant="outline" className="font-normal">
              #{tag}
            </Badge>
          ))}
        </div>
      </div>

      <div className="relative z-10 flex shrink-0 items-center gap-3 self-end sm:self-start">
        {selectable ? (
          <Checkbox
            aria-label={
              selected
                ? `Deselect ${todo.title}`
                : `Select ${todo.title}`
            }
            checked={selected}
            onCheckedChange={() => onSelectTodo?.(todo.id)}
            // The card itself also toggles selection; stopping propagation
            // here prevents a click on the checkbox from toggling twice.
            onClick={(event) => event.stopPropagation()}
            className="rounded-md p-4"
          />
        ) : (
          <>
            <Checkbox
              aria-label={
                todo.completed
                  ? `Mark ${todo.title} as active`
                  : `Mark ${todo.title} as complete`
              }
              className="rounded-md p-4"
              checked={todo.completed}
              onCheckedChange={() => onToggleTodo(todo.id)}
            />
            <Button
              variant="destructive"
              className="py-5 px-3"
              aria-label={`Delete ${todo.title}`}
              onClick={() => onDeleteTodo(todo.id)}
            >
              <Trash2 size={18} />
            </Button>
          </>
        )}
      </div>
    </Card>
  );
};

export default TodoItem;
