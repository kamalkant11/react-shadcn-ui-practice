import type { NewTodo, Todo } from "@/types/todo";

const API_URL = "http://localhost:3000/todos";

export async function fetchTodosApi(): Promise<Todo[]> {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch todos");
  }

  const data: Todo[] = await response.json();

  return data;
}

export async function createTodoApi(newTodo: NewTodo): Promise<Todo> {
  const response = await fetch("API_URL", {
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

export async function deleteTodoApi(id: number): Promise<void> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete todo");
  }
}

export async function updateTodoApi(
  id: number,
  updates: Partial<Todo>,
): Promise<Todo> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(updates),
  });

  if (!response.ok) {
    throw new Error("Failed to update todo");
  }

  return response.json()
}

export async function deleteCompletedTodosApi(
  completedTodos: Todo[],
): Promise<void> {
  await Promise.all(
    completedTodos.map((todo) =>
      fetch(`http://localhost:3000/todos/${todo.id}`, {
        method: "DELETE",
      }).then((response) => {
        if (!response.ok) {
          throw new Error(`Failed to delete todo ${todo.id}`);
        }
      }),
    ),
  );
}