import { ArrowLeft } from "lucide-react";
import { Link, useNavigate } from "react-router";

import TodoForm from "@/components/todo/TodoForm";
import { Button } from "@/components/ui/button";
import { useTodos } from "@/hooks/useTodos";

const NewTaskPage = () => {
  const navigate = useNavigate();
  const { addTodo } = useTodos();

  return (
    <main className="mx-auto flex w-full max-w-xl flex-col gap-1 px-4 pb-8 pt-4">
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
          New task
        </h1>
        <p className="text-sm text-muted-foreground">
          Capture the task, then add the details.
        </p>
      </header>

      <TodoForm addTodo={addTodo} onCreated={() => navigate("/tasks")} />
    </main>
  );
};

export default NewTaskPage;
