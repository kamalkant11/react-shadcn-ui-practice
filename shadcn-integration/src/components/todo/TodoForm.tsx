import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState, type ChangeEvent, type SubmitEvent } from "react";

interface TodoFormProps {
  addTodo: (title: string) => void;
}

const TodoForm = ({ addTodo }: TodoFormProps) => {
  const [todo, setTodo] = useState<string>("");

  const handleCreateTodo = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!todo.trim()) return;

    addTodo(todo);

    setTodo("");
  };

  return (
    <form
      onSubmit={handleCreateTodo}
      className="flex w-full max-w-xl space-x-4"
    >
      <Input
        id="create-todo"
        className="py-6 border-gray-400 border-2 md:text-lg"
        type="text"
        placeholder="What needs to be done?"
        value={todo}
        onChange={(event: ChangeEvent<HTMLInputElement>) =>
          setTodo(event.target.value)
        }
      />

      <Button className="px-4 py-6" type="submit">
        + Add New
      </Button>
    </form>
  );
};

export default TodoForm;
