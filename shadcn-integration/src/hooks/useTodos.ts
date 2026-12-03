import { useLocalStorage } from "./useLocalStorage";
import type { NewTodo, Todo, TodoFilter } from "@/types/todo";
import {
  fetchTodosApi,
  createTodoApi,
  deleteTodoApi,
  updateTodoApi,
  deleteCompletedTodosApi,
} from "@/api/todosApi";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";

export function useTodos() {
  // Fetch todos and store them in React Query's cache
  const todosQuery = useQuery({
    queryKey: ["todos"],
    queryFn: fetchTodosApi,
  });

  // Get todos from the query cache
  const todos = todosQuery.data ?? [];

  // Query states
  const loading = todosQuery.isPending;
  const error = todosQuery.error?.message ?? null;

  // Persist filter selection in localStorage
  const [filter, setFilter] = useLocalStorage<TodoFilter>("todo_filter", "all");

  // Access the query cache to update it locally
  const queryClient = useQueryClient();

  const createTodoMutation = useMutation({
    mutationFn: createTodoApi,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["todos"],
      });
    },
  });

  const deleteTodoMutation = useMutation({
    mutationFn: deleteTodoApi,

    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: ["todos"],
      }),
  });

  const updateTodoMutation = useMutation({
    mutationFn: ({ id, completed }: { id: string; completed: boolean }) =>
      updateTodoApi(id, { completed }),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["todos"],
      });
    },
  });

  const clearCompletedMutation = useMutation({
    mutationFn: deleteCompletedTodosApi,

    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: ["todos"],
      });
    },
  });

  // Add a todo
  const addTodo = (newTodo: NewTodo) => {
    createTodoMutation.mutate(newTodo);
  };

  // Delete a todo
  const deleteTodo = (id: string) => {
    deleteTodoMutation.mutate(id);
  };

  // Toggle a todo's completed status
  const toggleTodo = (id: string) => {
    const todo = todos.find((todo) => todo.id === id);

    if (!todo) return;

    updateTodoMutation.mutate({
      id,
      completed: !todo.completed,
    });
  };

  // Clear all completed todos
  const clearCompleted = () => {
    const completedTodos = todos.filter((todo) => todo.completed);

    if (completedTodos.length === 0) return;

    clearCompletedMutation.mutate(completedTodos);
  };
  // Calculate counts
  const totalCount = todos.length;

  const completedCount = todos.filter((todo) => todo.completed).length;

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
