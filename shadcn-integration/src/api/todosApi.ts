import type { NewTodo, Todo } from "@/types/todo";

export async function fetchTodos(): Promise<Todo[]> {
  const response = await fetch("http://localhost:3000/todos");

  if (!response.ok) {
    throw new Error("Failed to fetch todos");
  }

  const data: Todo[] = await response.json();

  return data;
}

export async function createTodo(newTodo: NewTodo): Promise<Todo> {
  const response = await fetch("http://localhost:3000/todos", {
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