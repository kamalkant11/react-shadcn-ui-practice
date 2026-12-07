import TodoItem from "./TodoItem";
import type { Todo } from "@/types/todo";

interface TodoListProps {
  todos: Todo[];
  onDeleteTodo: (id: string) => void;
  onToggleTodo: (id: string) => void;
  selectable?: boolean;
  selectedIds?: string[];
  onSelectTodo?: (id: string) => void;
}

const TodoList = ({
  todos,
  onDeleteTodo,
  onToggleTodo,
  selectable = false,
  selectedIds = [],
  onSelectTodo,
}: TodoListProps) => {
  return (
    <div className="flex w-full flex-col gap-3">
      {todos.map((todo) => (
        <TodoItem
          todo={todo}
          onDeleteTodo={onDeleteTodo}
          onToggleTodo={onToggleTodo}
          selectable={selectable}
          selected={selectedIds.includes(todo.id)}
          onSelectTodo={onSelectTodo}
          key={todo.id}
        />
      ))}
    </div>
  );
};

export default TodoList;
