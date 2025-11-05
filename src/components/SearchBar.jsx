import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SearchBar({ onSearch }) {
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  function submit(e) {
    e.preventDefault();
    const query = q.trim();
    onSearch && onSearch(query);
    if (query) navigate(`/search/${encodeURIComponent(query)}`);
    else navigate("/");
  }

  return (
    <form onSubmit={submit} className="flex items-center">
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        className="w-full border rounded-l-md px-3 py-2 focus:outline-none"
        placeholder="Search"
        aria-label="Search"
      />
      <button type="submit" className="px-3 py-2 border-l rounded-r-md bg-gray-50">
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="7" />
          <path d="M21 21l-4.35-4.35" />
        </svg>
      </button>
    </form>
  );
}
