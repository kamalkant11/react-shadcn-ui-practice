
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  deleteTodoApi,
  editTodoApi,
  fetchTodoApi,
  updateTodoApi,
} from "@/api/todosApi";
import type { NewTodo, Todo } from "@/types/todo";

export function useTodo(id: number) {
  const queryClient = useQueryClient();

  const cachedTodo = queryClient
    .getQueryData<Todo[]>(["todos"])
    ?.find((todo) => todo.id === id);

  const todoQuery = useQuery({
    queryKey: ["todos", id],
    queryFn: () => fetchTodoApi(id),
    initialData: cachedTodo,
    enabled: Number.isInteger(id) && id > 0,
  });

  const todo = todoQuery.data ?? null;

  const updateTodoMutation = useMutation({
    mutationFn: () => updateTodoApi(id),
    onSuccess: (updatedTodo) => {
      queryClient.setQueryData(["todos", id], updatedTodo);

      queryClient.setQueryData<Todo[]>(["todos"], (todos) =>
        todos?.map((item) =>
          item.id === id ? updatedTodo : item,
        ),
      );

      queryClient.invalidateQueries({
        queryKey: ["todos"],
        exact: true,
      });
    },
  });

  const editTodoMutation = useMutation({
    mutationFn: (updatedTodo: NewTodo) => editTodoApi(id, updatedTodo),

    onSuccess: (updatedTodo) => {
      queryClient.setQueryData(["todos", id], updatedTodo);

      queryClient.setQueryData<Todo[]>(["todos"], (todos) =>
        todos?.map((item) =>
          item.id === id ? updatedTodo : item,
        ),
      );

      queryClient.invalidateQueries({
        queryKey: ["todos"],
        exact: true,
      });
    },
  });

  const deleteTodoMutation = useMutation({
    mutationFn: () => deleteTodoApi(id),
    onSuccess: () => {
      queryClient.setQueryData<Todo | null>(["todos", id], null);

      queryClient.setQueryData<Todo[]>(["todos"], (todos) =>
        todos?.filter((item) => item.id !== id),
      );

      queryClient.invalidateQueries({
        queryKey: ["todos"],
        exact: true,
      });
    },
  });

  const toggleTodo = () => {
    if (!todo) return;
    updateTodoMutation.mutate();
  };

  const deleteTodo = async (onDeleted?: () => void) => {
    try {
      await deleteTodoMutation.mutateAsync();
      onDeleted?.();
    } catch {
      // actionError exposes the mutation error.
    }
  };

  const editTodo = (
    updatedTodo: NewTodo,
    onSuccess?: () => void,
  ) => {
    editTodoMutation.mutate(updatedTodo, { onSuccess });
  };

  return {
    todo,
    loading: todoQuery.isPending,
    error: todoQuery.error?.message ?? null,
    refetch: todoQuery.refetch,

    toggleTodo,
    deleteTodo,
    editTodo,

    updating: updateTodoMutation.isPending,
    editing: editTodoMutation.isPending,
    deleting: deleteTodoMutation.isPending,

    actionError:
      updateTodoMutation.error?.message ??
      editTodoMutation.error?.message ??
      deleteTodoMutation.error?.message ??
      null,
  };
}
