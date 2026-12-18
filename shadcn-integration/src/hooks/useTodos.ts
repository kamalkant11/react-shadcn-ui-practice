import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  createTodoApi,
  deleteCompletedTodosApi,
  deleteManyTodosApi,
  deleteTodoApi,
  fetchTodosApi,
  updateManyTodosApi,
  updateTodoApi,
  editTodoApi,
} from "@/api/todosApi";
import type { NewTodo } from "@/types/todo";

export function useTodos() {
  const todosQuery = useQuery({
    queryKey: ["todos"],
    queryFn: fetchTodosApi,
    staleTime: 10000,
  });

  const todos = todosQuery.data ?? [];

  const loading = todosQuery.isPending;
  const error = todosQuery.error?.message ?? null;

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
    mutationFn: ({ id }: { id: number }) => updateTodoApi(id),
    onSuccess: invalidateTodos,
  });

  const editTodoMutation = useMutation({
    mutationFn: ({ id, updatedTodo }: { id: number; updatedTodo: NewTodo }) =>
      editTodoApi(id, updatedTodo),
    onSuccess: invalidateTodos,
  });

  const clearCompletedMutation = useMutation({
    mutationFn: deleteCompletedTodosApi,
    onSettled: invalidateTodos,
  });

  const bulkUpdateMutation = useMutation({
    mutationFn: ({ ids }: { ids: number[] }) => updateManyTodosApi(ids),
    onSettled: invalidateTodos,
  });

  const bulkDeleteMutation = useMutation({
    mutationFn: deleteManyTodosApi,
    onSettled: invalidateTodos,
  });

  const addTodo = (newTodo: NewTodo, onSuccess?: () => void) => {
    createTodoMutation.mutate(newTodo, { onSuccess });
  };

  const deleteTodo = (id: number) => {
    deleteTodoMutation.mutate(id);
  };

  const toggleTodo = (id: number) => {
    const todo = todos.find((item) => item.id === id);

    if (!todo) return;

    updateTodoMutation.mutate({
      id,
    });
  };

  const editTodo = (
    id: number,
    updatedTodo: NewTodo,
    onSuccess?: () => void,
  ) => {
    editTodoMutation.mutate({ id, updatedTodo }, { onSuccess });
  };

  const clearCompleted = () => {
    const completedTodos = todos.filter((todo) => todo.completed);

    if (completedTodos.length === 0) return;

    clearCompletedMutation.mutate(completedTodos);
  };

  const bulkComplete = (ids: number[]) => {
    const idsToComplete = todos
      .filter((todo) => ids.includes(todo.id) && !todo.completed)
      .map((todo) => todo.id);

    if (idsToComplete.length === 0) return;

    bulkDeleteMutation.reset();
    bulkUpdateMutation.mutate({ ids: idsToComplete });
  };

  const bulkActivate = (ids: number[]) => {
    const idsToActivate = todos
      .filter((todo) => ids.includes(todo.id) && todo.completed)
      .map((todo) => todo.id);

    if (idsToActivate.length === 0) return;

    bulkDeleteMutation.reset();
    bulkUpdateMutation.mutate({ ids: idsToActivate });
  };

  const bulkDelete = (ids: number[], onSuccess?: () => void) => {
    if (ids.length === 0) return;

    bulkUpdateMutation.reset();
    bulkDeleteMutation.mutate(ids, { onSuccess });
  };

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
    editTodo,
    editing: editTodoMutation.isPending,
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
