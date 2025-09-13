import React, { useState, useEffect } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import ThemeToggle from "./components/ThemeToggle";
import SearchBar from "./components/SearchBar";
import "./App.css";

function App() {
  const [todos, setTodos] = useState(() => {
    // Load from localStorage
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });
  const [darkMode, setDarkMode] = useState(false);
  const [search, setSearch] = useState("");

  // Save to localStorage on every change
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = (todo) => {
    setTodos([...todos, todo]);
  };

  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const filteredTodos = todos.filter((t) =>
    t.text.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={darkMode ? "dark min-h-screen p-6" : "light min-h-screen p-6"}>
      <div className="max-w-xl mx-auto">
        <h1 className="text-3xl font-bold mb-4">✨ Advanced To-Do List</h1>
        
        <div className="flex justify-between items-center mb-4">
          <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
          <SearchBar search={search} setSearch={setSearch} />
        </div>

        <TodoForm addTodo={addTodo} />
        <TodoList
          todos={filteredTodos}
          toggleComplete={toggleComplete}
          deleteTodo={deleteTodo}
        />
      </div>
    </div>
  );
}

export default App;
