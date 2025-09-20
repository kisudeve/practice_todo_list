import { useContext } from "react";
import { TodoActionContext, TodoContext } from "./todoContext";

export function useTodoContext() {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error(
      `useTodoContext는 TodoContext로 감싼 컴포넌트 안에서만 호출할 수 있습니다`
    );
  }

  return context;
}
export function useTodoActionContext() {
  const context = useContext(TodoActionContext);
  if (!context) {
    throw new Error(
      `useTodoActionContext TodoContext로 감싼 컴포넌트 안에서만 호출할 수 있습니다`
    );
  }

  return context;
}
