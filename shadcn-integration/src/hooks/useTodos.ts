
import { useLocalStorage } from "./useLocalStorage";
import type { NewTodo, Todo, TodoFilter } from "@/types/todo";
import { fetchTodos, createTodo } from "@/api/todosApi";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";

export function useTodos() {
  // Fetch todos and store them in React Query's cache
  const todosQuery = useQuery({
    queryKey: ["todos"],
    queryFn: fetchTodos,
  });

  // Access the query cache to update it locally
  const queryClient = useQueryClient();

  const createTodoMutation = useMutation({
  mutationFn: createTodo,

  onSuccess: () => {
    queryClient.invalidateQueries({
      queryKey: ["todos"],
    });
  },
});

  // Get todos from the query cache
  const todos = todosQuery.data ?? [];

  // Query states
  const loading = todosQuery.isPending;
  const error = todosQuery.error?.message ?? null;

  // Persist filter selection in localStorage
  const [filter, setFilter] = useLocalStorage<TodoFilter>(
    "todo_filter",
    "all",
  );

  // Add a todo to the cache
  const addTodo = (newTodo: NewTodo) => {
    createTodoMutation.mutate(newTodo)
  };

  // Delete a todo from the cache
  const deleteTodo = (id: number) => {
    queryClient.setQueryData<Todo[]>(["todos"], (oldTodos) =>
      oldTodos?.filter((todo) => todo.id !== id),
    );
  };

  // Toggle a todo's completed status
  const toggleTodo = (id: number) => {
    queryClient.setQueryData<Todo[]>(["todos"], (oldTodos) =>
      oldTodos?.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo,
      ),
    );
  };

  // Clear all completed todos
  const clearCompleted = () => {
    queryClient.setQueryData<Todo[]>(["todos"], (oldTodos) =>
      oldTodos?.filter((todo) => !todo.completed),
    );
  };

  // Calculate counts
  const totalCount = todos.length;

  const completedCount = todos.filter(
    (todo) => todo.completed,
  ).length;

  const activeCount = totalCount - completedCount;

  // Filter todos
  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  return {
    todos: filteredTodos,
    loading,
    error,
    filter,
    setFilter,
    addTodo,
    deleteTodo,
    toggleTodo,
    totalCount,
    completedCount,
    activeCount,
    clearCompleted,
  };
}
