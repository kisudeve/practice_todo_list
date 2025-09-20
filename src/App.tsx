import Todo from "./components/Todo";
import TodoProviders from "./contexts/todos/todoProvider";

export default function App() {
  return (
    <>
      <TodoProviders>
        <Todo />
      </TodoProviders>
    </>
  );
}
