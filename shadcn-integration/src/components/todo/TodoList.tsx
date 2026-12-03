import TodoItem from "./TodoItem";
import type { Todo } from "@/types/todo";

interface TodoListProps {
  todos: Todo[];
  onDeleteTodo: (id: string) => void;
  onToggleTodo: (id: string) => void;
}

const TodoList = ({ todos, onDeleteTodo, onToggleTodo }: TodoListProps) => {
  return (
    <div className="flex w-full flex-col gap-3">
      {todos.map((todo) => (
        <TodoItem
          todo={todo}
          onDeleteTodo={onDeleteTodo}
          onToggleTodo={onToggleTodo}
          key={todo.id}
        />
      ))}
    </div>
  );
};

export default TodoList;
