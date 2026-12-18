import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlignLeft,
  CalendarDays,
  Flag,
  ListPlus,
  Plus,
  Tag,
  Type,
} from "lucide-react";
import type { ReactNode } from "react";
import { useEffect } from "react";
import {
  Controller,
  useForm,
  type FieldError as FormFieldError,
} from "react-hook-form";
import { useNavigate } from "react-router";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

import {
  parseTags,
  todoFormSchema,
  type Priority,
  type TodoFormValues,
} from "@/schemas/todo";
import type { NewTodo, Todo } from "@/types/todo";

interface TodoFormProps {
  addTodo?: (todo: NewTodo, onSuccess?: () => void) => void;
  editTodo?: (todo: NewTodo, onSuccess?: () => void) => void;
  todo?: Todo;
  editing?: boolean;
}

interface FieldMessageProps {
  error?: FormFieldError;
  children?: ReactNode;
}

const priorities: ReadonlyArray<{ label: string; value: Priority }> = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
];

const FieldMessage = ({ error, children }: FieldMessageProps) => (
  <div className="min-h-4 text-xs" aria-live="polite">
    {error ? <FieldError errors={[error]} className="text-xs" /> : children}
  </div>
);

const TodoForm = ({
  addTodo,
  editTodo,
  todo,
  editing = false,
}: TodoFormProps) => {
  const navigate = useNavigate();
  const today = new Date().toISOString().slice(0, 10);

  const form = useForm<TodoFormValues>({
    resolver: zodResolver(todoFormSchema),
    defaultValues: {
      title: "",
      description: "",
      dueDate: "",
      priority: "medium",
      tags: "",
    },
    mode: "onTouched",
  });

  useEffect(() => {
    if (!todo) return;

    form.reset({
      title: todo.title,
      description: todo.description ?? "",
      dueDate: todo.dueDate ?? "",
      priority: todo.priority,
      tags: todo.tags.join(", "),
    });
  }, [todo, form]);

  const onSubmit = (values: TodoFormValues) => {
    const updatedTodo: NewTodo = {
      title: values.title,
      description: values.description ?? "",
      dueDate: values.dueDate ?? "",
      priority: values.priority,
      tags: parseTags(values.tags),
    };

    const onSuccess = () => {
      form.reset();
      navigate("/tasks", { replace: true });
    };

    if (todo && editTodo) {
      editTodo(updatedTodo, onSuccess);
    } else if (addTodo) {
      addTodo(updatedTodo, onSuccess);
    }
  };

  return (
    <Card size="sm" className="w-full overflow-hidden shadow-md">
      <CardHeader className="border-b bg-muted/30">
        <div className="flex items-center gap-2.5">
          <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/10">
            <ListPlus className="size-4" />
          </div>

          <div className="space-y-0.5">
            <CardTitle>{todo ? "Edit task" : "Add a task"}</CardTitle>

            <CardDescription className="text-xs">
              {todo
                ? "Update your task details."
                : "Capture the task, then set the details."}
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <form
          id="todo-form"
          onSubmit={form.handleSubmit(onSubmit)}
          noValidate
          className="space-y-3"
        >
          <FieldGroup className="gap-3">
            <Controller
              name="title"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name} className="gap-1.5">
                    <Type className="size-3.5 text-muted-foreground" />
                    Title
                  </FieldLabel>

                  <Input
                    {...field}
                    id={field.name}
                    type="text"
                    className="h-9"
                    placeholder="What needs to be done?"
                    autoComplete="off"
                    aria-invalid={fieldState.invalid}
                  />

                  <FieldMessage error={fieldState.error}>
                    <FieldDescription className="text-xs">
                      Keep it short and action-focused.
                    </FieldDescription>
                  </FieldMessage>
                </Field>
              )}
            />

            <Controller
              name="description"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name} className="gap-1.5">
                    <AlignLeft className="size-3.5 text-muted-foreground" />
                    Description
                    <span className="font-normal text-muted-foreground">
                      Optional
                    </span>
                  </FieldLabel>

                  <Textarea
                    {...field}
                    value={field.value ?? ""}
                    id={field.name}
                    rows={3}
                    maxLength={500}
                    className="min-h-20 resize-y"
                    placeholder="Add notes, links, or extra context..."
                    aria-invalid={fieldState.invalid}
                  />

                  <FieldMessage error={fieldState.error}>
                    <FieldDescription className="text-xs">
                      Up to 500 characters.
                    </FieldDescription>
                  </FieldMessage>
                </Field>
              )}
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <Controller
                name="dueDate"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={field.name} className="gap-1.5">
                      <CalendarDays className="size-3.5 text-muted-foreground" />
                      Due date
                      <span className="font-normal text-muted-foreground">
                        Optional
                      </span>
                    </FieldLabel>

                    <Input
                      {...field}
                      value={field.value ?? ""}
                      id={field.name}
                      type="date"
                      className="h-9"
                      min={today}
                      aria-invalid={fieldState.invalid}
                    />

                    <FieldMessage error={fieldState.error}>
                      <FieldDescription className="text-xs">
                        Leave empty if there&apos;s no deadline.
                      </FieldDescription>
                    </FieldMessage>
                  </Field>
                )}
              />

              <Controller
                name="priority"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={field.name} className="gap-1.5">
                      <Flag className="size-3.5 text-muted-foreground" />
                      Priority
                    </FieldLabel>

                    <Select
                      name={field.name}
                      value={field.value}
                      onValueChange={field.onChange}
                      items={priorities}
                    >
                      <SelectTrigger
                        id={field.name}
                        className="h-9 w-full"
                        aria-invalid={fieldState.invalid}
                      >
                        <SelectValue placeholder="Select priority" />
                      </SelectTrigger>

                      <SelectContent>
                        {priorities.map((priority) => (
                          <SelectItem
                            key={priority.value}
                            value={priority.value}
                          >
                            {priority.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>

                    <FieldMessage error={fieldState.error}>
                      <FieldDescription className="text-xs">
                        How urgent is this task?
                      </FieldDescription>
                    </FieldMessage>
                  </Field>
                )}
              />
            </div>

            <Controller
              name="tags"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name} className="gap-1.5">
                    <Tag className="size-3.5 text-muted-foreground" />
                    Tags
                    <span className="font-normal text-muted-foreground">
                      Optional
                    </span>
                  </FieldLabel>

                  <Input
                    {...field}
                    id={field.name}
                    type="text"
                    className="h-9"
                    placeholder="work, urgent"
                    autoComplete="off"
                    aria-invalid={fieldState.invalid}
                  />

                  <FieldMessage error={fieldState.error}>
                    <FieldDescription className="text-xs">
                      Comma-separated, up to 5 tags.
                    </FieldDescription>
                  </FieldMessage>
                </Field>
              )}
            />
          </FieldGroup>
        </form>
      </CardContent>

      <CardFooter>
        <Button
          type="submit"
          form="todo-form"
          disabled={editing}
          className="h-9 w-full gap-2"
        >
          {editing ? (
            "Saving..."
          ) : todo ? (
            "Save changes"
          ) : (
            <>
              <Plus className="size-4" />
              Add task
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default TodoForm;
