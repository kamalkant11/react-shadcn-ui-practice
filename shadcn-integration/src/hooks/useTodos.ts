import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import {
  createTodoApi,
  deleteCompletedTodosApi,
  deleteManyTodosApi,
  deleteTodoApi,
  fetchTodosApi,
  updateManyTodosApi,
  updateTodoApi,
} from "@/api/todosApi";
import type { NewTodo, Todo } from "@/types/todo";

export function useTodos() {
  // Fetch todos and store them in React Query's cache.
  const todosQuery = useQuery({
    queryKey: ["todos"],
    queryFn: fetchTodosApi,
    staleTime: 10000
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

  // One mutation for both "mark complete" and "mark active": only the
  // `completed` value changes, so there is no need for two mutations.
  const bulkUpdateMutation = useMutation({
    mutationFn: ({ ids, completed }: { ids: string[]; completed: boolean }) =>
      updateManyTodosApi(ids, { completed }),
    onSettled: invalidateTodos,
  });

  const bulkDeleteMutation = useMutation({
    mutationFn: deleteManyTodosApi,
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

  // Bulk actions. The early return keeps an empty selection from firing
  // a pointless network request. Each action clears the other mutation's
  // error first, so the bar never shows a stale message from a previous
  // operation.
  const bulkComplete = (ids: string[]) => {
    if (ids.length === 0) return;

    bulkDeleteMutation.reset();
    bulkUpdateMutation.mutate({ ids, completed: true });
  };

  const bulkActivate = (ids: string[]) => {
    if (ids.length === 0) return;

    bulkDeleteMutation.reset();
    bulkUpdateMutation.mutate({ ids, completed: false });
  };

  // The optional callback runs after the server confirms the delete, so
  // the page can exit select mode only when the work actually succeeded.
  const bulkDelete = (ids: string[], onSuccess?: () => void) => {
    if (ids.length === 0) return;

    bulkUpdateMutation.reset();
    bulkDeleteMutation.mutate(ids, { onSuccess });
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
    bulkComplete,
    bulkActivate,
    bulkDelete,
    bulkUpdating: bulkUpdateMutation.isPending,
    bulkDeleting: bulkDeleteMutation.isPending,
    bulkError:
      bulkUpdateMutation.error?.message ??
      bulkDeleteMutation.error?.message ??
      null,
    totalCount,
    completedCount,
    activeCount,
  };
}
