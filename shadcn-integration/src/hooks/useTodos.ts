import { useEffect, useState } from "react";
import { useLocalStorage } from "./useLocalStorage";
import type { NewTodo, Todo, TodoFilter } from "@/types/todo";
import { fetchTodos } from "@/api/todosApi";

export function useTodos() {
  // 1. State & Initial Load
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [filter, setFilter] = useLocalStorage<TodoFilter>("todo_filter", "all");

  useEffect(() => {
    const loadTodos = async () => {
      try {
        const initialTodos = await fetchTodos();
        setTodos(initialTodos);
      } catch (error) {
        console.log(error)
        if (error instanceof Error) {
          setError(error.message);
        } else {
          setError("Something went wrong while fetching todos");
        }
      } finally {
        setLoading(false);
      }
    };

    loadTodos();
  }, []);

  // 3. Action: Add Todo
  const addTodo = (input: NewTodo) => {
    const title = input.title.trim();
    if (!title) return;

    setTodos((prevTodos) => [
      ...prevTodos,
      // Spread the form values first, then add the fields the form doesn't own.
      { ...input, id: Date.now(), title, completed: false },
    ]);
  };

  // 4. Action: Delete Todo
  const deleteTodo = (id: number) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  };

  // 5. Action: Toggle Todo
  const toggleTodo = (id: number) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  // 6. Derived State (Calculated directly from todos—no extra useState needed!)
  const totalCount = todos.length;
  const completedCount = todos.filter((todo) => todo.completed).length;
  const activeCount = totalCount - completedCount;

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  const clearCompleted = () => {
    setTodos((prevTodos) => prevTodos.filter((todo) => !todo.completed));
  };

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
