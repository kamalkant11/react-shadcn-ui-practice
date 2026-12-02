import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { deleteTodoApi, fetchTodoApi, updateTodoApi } from "@/api/todosApi";
import type { Todo } from "@/types/todo";

/**
 * Loads one todo by id and exposes the actions that belong to it.
 *
 * The list query already holds every todo, so when the user clicks a task we
 * seed this query from that cache. The detail page paints immediately and the
 * server is only reached on a direct URL load (or a refresh).
 */
export function useTodo(id: string) {
  const queryClient = useQueryClient();

  const cachedTodo = queryClient
    .getQueryData<Todo[]>(["todos"])
    ?.find((todo) => todo.id === id);

  const todoQuery = useQuery({
    // Child of ["todos"], so invalidating the list also invalidates this.
    queryKey: ["todos", id],
    queryFn: () => fetchTodoApi(id),
    initialData: cachedTodo,
    enabled: Boolean(id),
  });

  const todo = todoQuery.data ?? null;

  const updateTodoMutation = useMutation({
    mutationFn: (completed: boolean) => updateTodoApi(id, { completed }),
    onSuccess: (updatedTodo) => {
      // Patch both caches so the detail page and the list agree right away.
      queryClient.setQueryData(["todos", id], updatedTodo);
      queryClient.setQueryData<Todo[]>(["todos"], (todos) =>
        todos?.map((item) => (item.id === id ? updatedTodo : item)),
      );

      // Exact match: mark the list stale without touching this detail entry.
      queryClient.invalidateQueries({ queryKey: ["todos"], exact: true });
    },
  });

  const deleteTodoMutation = useMutation({
    mutationFn: () => deleteTodoApi(id),
    onSuccess: () => {
      // Data is gone on the server; keep this entry as a cached "not found"
      // and drop it from the list without waiting for a refetch.
      queryClient.setQueryData<Todo | null>(["todos", id], null);
      queryClient.setQueryData<Todo[]>(["todos"], (todos) =>
        todos?.filter((item) => item.id !== id),
      );
      queryClient.invalidateQueries({ queryKey: ["todos"], exact: true });
    },
  });

  const toggleTodo = () => {
    if (!todo) return;

    updateTodoMutation.mutate(!todo.completed);
  };

  const deleteTodo = async (onDeleted?: () => void) => {
    try {
      await deleteTodoMutation.mutateAsync();
      onDeleted?.();
    } catch {
      // The page stays mounted; actionError exposes the message.
    }
  };

  return {
    todo,
    loading: todoQuery.isPending,
    error: todoQuery.error?.message ?? null,
    refetch: todoQuery.refetch,
    toggleTodo,
    deleteTodo,
    updating: updateTodoMutation.isPending,
    deleting: deleteTodoMutation.isPending,
    actionError:
      updateTodoMutation.error?.message ??
      deleteTodoMutation.error?.message ??
      null,
  };
}
