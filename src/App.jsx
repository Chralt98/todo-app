import React, { useState } from "react";

const initialTodos = [
  { id: 1, text: "React Todo App starten", done: false },
  { id: 2, text: "Erstes Todo abhaken", done: true },
];

export default function App() {
  const [todos, setTodos] = useState(initialTodos);
  const [text, setText] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const value = text.trim();

    if (!value) {
      return;
    }

    setTodos((currentTodos) => [
      { id: Date.now(), text: value, done: false },
      ...currentTodos,
    ]);
    setText("");
  }

  function toggleTodo(id) {
    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo,
      ),
    );
  }

  function deleteTodo(id) {
    setTodos((currentTodos) => currentTodos.filter((todo) => todo.id !== id));
  }

  return (
    <main className="app">
      <h1>Todo App</h1>

      <form className="todo-form" onSubmit={handleSubmit}>
        <input
          aria-label="Neues Todo"
          onChange={(event) => setText(event.target.value)}
          placeholder="Neues Todo"
          value={text}
        />
        <button type="submit">Add</button>
      </form>

      <ul className="todo-list">
        {todos.map((todo) => (
          <li className="todo-item" key={todo.id}>
            <label>
              <input
                checked={todo.done}
                onChange={() => toggleTodo(todo.id)}
                type="checkbox"
              />
              <span className={todo.done ? "done" : ""}>{todo.text}</span>
            </label>
            <button onClick={() => deleteTodo(todo.id)} type="button">
              Delete
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}
