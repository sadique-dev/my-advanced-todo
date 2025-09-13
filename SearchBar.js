import React from "react";

function SearchBar({ search, setSearch }) {
  return (
    <input
      type="text"
      placeholder="Search tasks..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="p-2 rounded-lg border border-gray-300 dark:bg-gray-800 dark:text-white"
    />
  );
}

export default SearchBar;
