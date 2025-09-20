import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState: {
  todos: Todo[];
} = {
  todos: [],
};
const todoSlice = createSlice({
  name: "todoSlice",
  initialState,
  reducers: {
    addTodo: (state, action: PayloadAction<{ text: string }>) => {
      const uuid = (
        Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
      ).toUpperCase();
      state.todos = [
        ...state.todos,
        {
          id: uuid,
          text: action.payload.text,
          completed: false,
        },
      ];
    },
    deleteTodo: (state, action: PayloadAction<{ id: string }>) => {
      state.todos = state.todos.filter((todo) => todo.id !== action.payload.id);
    },
    toggleTodo: (state, action: PayloadAction<{ id: string }>) => {
      state.todos = state.todos.map((todo) =>
        todo.id === action.payload.id ? { ...todo, comspleted: true } : todo
      );
    },
    updateTodo: (
      state,
      action: PayloadAction<{ id: string; text: string }>
    ) => {
      state.todos = state.todos.map((todo) =>
        todo.id === action.payload.id
          ? { ...todo, text: action.payload.text }
          : todo
      );
    },
  },
});
export const { addTodo, deleteTodo, toggleTodo, updateTodo } =
  todoSlice.actions;
export default todoSlice.reducer;
