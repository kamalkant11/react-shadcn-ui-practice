import type { NewTodo, Todo } from "@/types/todo";
import { apiFetch } from "@/api/api";

export async function fetchTodosApi(): Promise<Todo[]> {
  const response = await apiFetch("/todos");

  if (!response.ok) {
    throw new Error("Failed to fetch todos");
  }

  const data: Todo[] = await response.json();

  return data;
}

export async function fetchTodoApi(id: number): Promise<Todo | null> {
  const response = await apiFetch(`/todos/${id}`);

  // A missing task is a normal outcome on the detail route, not a failure.
  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error("Failed to fetch todo");
  }

  return response.json();
}

export async function createTodoApi(newTodo: NewTodo): Promise<Todo> {
  const response = await apiFetch("/todos", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(newTodo),
  });

  if (!response.ok) {
    throw new Error("Failed to create todo");
  }

  return response.json();
}

export async function editTodoApi(
  id: number,
  updatedTodo: NewTodo,
): Promise<Todo> {
  const response = await apiFetch(`/todos/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updatedTodo),
  });

  if (!response.ok) throw new Error("Failed to update todo");

  return response.json();
}

export async function deleteTodoApi(id: number): Promise<void> {
  const response = await apiFetch(`/todos/${id}`, {
    method: "DELETE",
  });

  // Already missing means the desired end state is already true. This also
  // makes a retried bulk delete safe when an earlier attempt partly worked.
  if (response.status === 404) {
    return;
  }

  if (!response.ok) {
    throw new Error("Failed to delete todo");
  }
}

export async function updateTodoApi(id: number): Promise<Todo> {
  const response = await apiFetch(`/todos/${id}`, {
    method: "PATCH",
  });

  if (!response.ok) {
    throw new Error("Failed to update todo");
  }

  return response.json();
}

export async function updateManyTodosApi(ids: number[]): Promise<void> {
  // json-server has no bulk endpoint, so this is one PATCH per task.
  //
  // IMPORTANT: the dev server must run WITHOUT `--watch`. With the
  // watcher enabled, every write reloads db.json and concurrent requests
  // are aborted or silently lost. `Promise.allSettled` starts every
  // request in parallel and waits for all of them, successful or not.
  const results = await Promise.allSettled(ids.map((id) => updateTodoApi(id)));

  let failureCount = 0;

  results.forEach((result, index) => {
    if (result.status === "rejected") {
      failureCount += 1;
      console.error(
        `Bulk update failed for todo "${ids[index]}":`,
        result.reason,
      );
    }
  });

  if (failureCount > 0) {
    throw new Error(
      `Updated ${ids.length - failureCount} of ${ids.length} tasks; ${failureCount} failed.`,
    );
  }
}

export async function deleteManyTodosApi(ids: number[]): Promise<void> {
  // Parallel and best effort, for the same reason as the update above.
  // A 404 counts as success inside deleteTodoApi, so retries do not get
  // stuck on tasks that an earlier partial run already deleted.
  const results = await Promise.allSettled(ids.map((id) => deleteTodoApi(id)));

  let failureCount = 0;

  results.forEach((result, index) => {
    if (result.status === "rejected") {
      failureCount += 1;
      console.error(
        `Bulk delete failed for todo "${ids[index]}":`,
        result.reason,
      );
    }
  });

  if (failureCount > 0) {
    throw new Error(
      `Deleted ${ids.length - failureCount} of ${ids.length} tasks; ${failureCount} failed.`,
    );
  }
}

export async function deleteCompletedTodosApi(
  completedTodos: Todo[],
): Promise<void> {
  await deleteManyTodosApi(completedTodos.map((todo) => todo.id));
}
