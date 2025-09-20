import { useState } from "react";
import Button from "./html/Button";
import Input from "./html/Input";
import { useTodoActionContext } from "../contexts/todos/useTodoContext";

export default function TodoEditor() {
  const [text, setText] = useState("");
  const { addTodo } = useTodoActionContext();
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addTodo(text);
    setText("");
  };
  return (
    <>
      <form className="todo__form" onSubmit={handleSubmit}>
        <div className="todo__editor">
          <Input
            type="text"
            className="todo__input"
            placeholder="Enter Todo List"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <Button className="todo__button" type="submit">
            Add
          </Button>
        </div>
      </form>
    </>
  );
}
