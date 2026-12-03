import { CalendarDays, Trash2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import type { Todo } from "@/types/todo";
import { Priority } from "@/schemas/todo";

interface TodoItemProps {
  todo: Todo;
  onDeleteTodo: (id: string) => void;
  onToggleTodo: (id: string) => void;
}

const priorityConfig = {
  low: { label: "Low", variant: "secondary" },
  medium: { label: "Medium", variant: "default" },
  high: { label: "High", variant: "destructive" },
} as const satisfies Record<
  Priority,
  { label: string; variant: "secondary" | "default" | "destructive" }
>;

const formatDueDate = (value: string) => {
  const date = new Date(`${value}T00:00:00`);

  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
};

const TodoItem = ({ todo, onDeleteTodo, onToggleTodo }: TodoItemProps) => {
  const priority = todo.priority ? priorityConfig[todo.priority] : null;
  const tags = todo.tags ?? [];
  const today = new Date().toISOString().slice(0, 10);
  const isOverdue = Boolean(
    todo.dueDate && !todo.completed && todo.dueDate < today,
  );

  return (
    <Card
      className={`flex w-full flex-col gap-3 border-2 px-4 py-4 shadow-lg transition-all duration-200 sm:flex-row sm:items-start sm:justify-between ${
        todo.completed
          ? "bg-muted/50 border-primary/40 opacity-75"
          : "bg-card border-border"
      }`}
    >
      <div className="min-w-0 space-y-2">
        <CardTitle
          className={`text-lg wrap-break ${
            todo.completed
              ? "text-muted-foreground line-through"
              : "text-card-foreground"
          }`}
        >
          {todo.title}
        </CardTitle>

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

      <div className="flex shrink-0 items-center gap-3 self-end sm:self-start">
        <Checkbox
          className="rounded-md p-4"
          checked={todo.completed}
          onCheckedChange={() => onToggleTodo(todo.id)}
        />
        <Button
          variant="destructive"
          className="py-5 px-3"
          onClick={() => onDeleteTodo(todo.id)}
        >
          <Trash2 size={18} />
        </Button>
      </div>
    </Card>
  );
};

export default TodoItem;
