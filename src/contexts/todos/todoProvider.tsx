import { useMemo, useState } from "react";
import { TodoActionContext, TodoContext } from "./todoContext";

export default function TodoProviders({
  children,
}: {
  children: React.ReactNode;
}) {
  const [todos, setTodos] = useState<Todo[]>([]);
  const addTodo = (text: string) => {
    const uuid = (
      Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
    ).toUpperCase();
    setTodos((todos) => [
      ...todos,
      {
        id: uuid,
        text,
        completed: false,
      },
    ]);
  };
  const toggleTodo = (id: string) => {
    setTodos((todos) =>
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: true } : todo
      )
    );
  };
  const deleteTodo = (id: string) => {
    setTodos((todos) => todos.filter((todo) => todo.id !== id));
  };
  const updateTodo = (id: string, text: string) => {
    setTodos((todos) =>
      todos.map((todo) => (todo.id === id ? { ...todo, text } : todo))
    );
  };
  const memoization = useMemo(
    () => ({ addTodo, toggleTodo, updateTodo, deleteTodo }),
    []
  );
  return (
    <TodoActionContext value={memoization}>
      <TodoContext value={{ todos }}>{children}</TodoContext>
    </TodoActionContext>
  );
}
