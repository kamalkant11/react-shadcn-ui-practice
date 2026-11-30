import TodoItem from "./TodoItem";
import type { Todo } from "@/types/todo";

interface TodoListProps {
  todos: Todo[];
  onDeleteTodo: (id: number) => void;
  onToggleTodo: (id: number) => void;
}

const TodoList = ({ todos, onDeleteTodo, onToggleTodo }: TodoListProps) => {
  return (
    <div className="flex flex-col w-full max-w-xl gap-4 m-4">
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
