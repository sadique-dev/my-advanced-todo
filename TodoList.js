import React from "react";

function TodoList({ todos, toggleComplete, deleteTodo }) {
  if (todos.length === 0) {
    return <p className="text-gray-500 dark:text-gray-400">No tasks yet...</p>;
  }

  return (
    <ul className="space-y-2">
      {todos.map((todo) => (
        <li
          key={todo.id}
          className="flex justify-between items-center p-2 bg-white dark:bg-gray-700 rounded-lg shadow"
        >
          <div>
            <span
              onClick={() => toggleComplete(todo.id)}
              className={`cursor-pointer ${
                todo.completed ? "line-through text-gray-400" : ""
              }`}
            >
              {todo.text}
            </span>
            {todo.date && (
              <span className="ml-2 text-sm text-gray-500">
                📅 {todo.date}
              </span>
            )}
          </div>
          <button
            onClick={() => deleteTodo(todo.id)}
            className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
          >
            ❌
          </button>
        </li>
      ))}
    </ul>
  );
}

export default TodoList;
