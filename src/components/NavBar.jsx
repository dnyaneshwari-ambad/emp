import React from "react";
import { Link, useNavigate } from "react-router-dom";
import SearchBar from "./SearchBar";

function LogoIcon({ className = "w-6 h-6" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M10 15l5.19-3L10 9v6z" />
    </svg>
  );
}

export default function NavBar({ onSearch }) {
  const navigate = useNavigate();

  const handleLogo = (e) => {
    e.preventDefault();
    navigate("/");
  };

  return (
    <header className="app-nav bg-white border-b sticky top-0 z-40">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-4">
            <button
              onClick={() => {}}
              className="p-2 rounded hover:bg-gray-100"
              aria-label="menu"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
            </button>

            <Link to="/" onClick={handleLogo} className="flex items-center gap-2">
              <div className="text-red-600 bg-red-50 rounded-full p-1">
                <LogoIcon />
              </div>
              <span className="font-semibold text-lg">YT Clone</span>
            </Link>
          </div>

          <div className="flex-1 px-4 hidden md:block">
            <SearchBar onSearch={onSearch} />
          </div>

          <div className="flex items-center gap-3">
            <button className="hidden sm:inline-flex items-center px-3 py-1 border rounded-md text-sm">Upload</button>
            <Link to="/profile" className="w-9 h-9 rounded-full bg-gray-200 overflow-hidden block">
              <img src="https://i.pravatar.cc/40?img=5" alt="avatar" className="w-full h-full object-cover" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
