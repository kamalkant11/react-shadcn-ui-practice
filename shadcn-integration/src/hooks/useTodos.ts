import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import {
  createTodoApi,
  deleteCompletedTodosApi,
  deleteTodoApi,
  fetchTodosApi,
  updateTodoApi,
} from "@/api/todosApi";
import type { NewTodo, Todo } from "@/types/todo";

export function useTodos() {
  // Fetch todos and store them in React Query's cache.
  const todosQuery = useQuery({
    queryKey: ["todos"],
    queryFn: fetchTodosApi,
  });

  // All todos; the page decides which subset to display.
  const todos = todosQuery.data ?? [];

  const loading = todosQuery.isPending;
  const error = todosQuery.error?.message ?? null;

  // Access the query cache to update it after mutations.
  const queryClient = useQueryClient();

  const invalidateTodos = () =>
    queryClient.invalidateQueries({ queryKey: ["todos"] });

  const createTodoMutation = useMutation({
    mutationFn: createTodoApi,
    onSuccess: invalidateTodos,
  });

  const deleteTodoMutation = useMutation({
    mutationFn: deleteTodoApi,
    onSuccess: invalidateTodos,
  });

  const updateTodoMutation = useMutation({
    mutationFn: ({ id, completed }: { id: string; completed: boolean }) =>
      updateTodoApi(id, { completed }),
    onSuccess: invalidateTodos,
  });

  const clearCompletedMutation = useMutation({
    mutationFn: deleteCompletedTodosApi,
    onSettled: invalidateTodos,
  });

  // Add a todo. The optional callback runs after the server confirms,
  // and after the list has been invalidated.
  const addTodo = (newTodo: NewTodo, onSuccess?: () => void) => {
    createTodoMutation.mutate(newTodo, { onSuccess });
  };

  // Delete a todo.
  const deleteTodo = (id: string) => {
    deleteTodoMutation.mutate(id);
  };

  // Toggle a todo's completed status. Always searches the full list,
  // never a filtered subset.
  const toggleTodo = (id: string) => {
    const todo = todos.find((item) => item.id === id);

    if (!todo) return;

    updateTodoMutation.mutate({
      id,
      completed: !todo.completed,
    });
  };

  // Clear all completed todos.
  const clearCompleted = () => {
    const completedTodos = todos.filter((todo) => todo.completed);

    if (completedTodos.length === 0) return;

    clearCompletedMutation.mutate(completedTodos);
  };

  // Calculate counts from the full list.
  const totalCount = todos.length;
  const completedCount = todos.filter((todo) => todo.completed).length;
  const activeCount = totalCount - completedCount;

  return {
    todos,
    loading,
    error,
    addTodo,
    deleteTodo,
    toggleTodo,
    clearCompleted,
    totalCount,
    completedCount,
    activeCount,
  };
}
