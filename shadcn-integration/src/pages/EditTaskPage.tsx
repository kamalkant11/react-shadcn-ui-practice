
import { ArrowLeft } from "lucide-react";
import { Link, useParams } from "react-router";

import TodoForm from "@/components/todo/TodoForm";
import { Button } from "@/components/ui/button";
import { useTodo } from "@/hooks/useTodo";

const EditTaskPage = () => {
  const { id } = useParams();
  const todoId = Number(id);

  const {
    todo,
    loading,
    error,
    editTodo,
    editing,
  } = useTodo(todoId);

  return (
    <main className="mx-auto flex w-full max-w-xl flex-col gap-4 px-4 pb-8 pt-4">
      <div>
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
      </div>

      <header className="space-y-1">
        <h1 className="text-xl font-bold tracking-tight sm:text-2xl">
          Edit task
        </h1>

        <p className="text-sm text-muted-foreground">
          Update your task details.
        </p>
      </header>

      {!Number.isInteger(todoId) || todoId <= 0 ? (
        <p className="text-sm text-destructive">
          Invalid task ID.
        </p>
      ) : loading ? (
        <p className="text-sm text-muted-foreground">
          Loading task...
        </p>
      ) : error ? (
        <p className="text-sm text-destructive">{error}</p>
      ) : !todo ? (
        <p className="text-sm text-destructive">
          Task not found.
        </p>
      ) : (
        <TodoForm
          todo={todo}
          editTodo={editTodo}
          editing={editing}
        />
      )}
    </main>
  );
};

export default EditTaskPage;
