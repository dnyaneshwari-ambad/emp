import React from "react";
import { Link } from "react-router-dom";

const items = [
  { title: "Home", to: "/" },
  { title: "Trending", to: "/trending" },
  { title: "Subscriptions", to: "/subscriptions" },
  { title: "Library", to: "/library" },
];

export default function Sidebar() {
  return (
    <aside className="hidden lg:block w-64 p-4">
      <nav className="space-y-1">
        {items.map((it) => (
          <Link key={it.to} to={it.to} className="flex items-center gap-3 py-2 px-3 rounded hover:bg-gray-100">
            <div className="w-6 h-6 bg-gray-200 rounded-sm" />
            <span className="text-sm">{it.title}</span>
          </Link>
        ))}
      </nav>
      <div className="mt-6 text-sm text-gray-500">Explore</div>
      <div className="mt-2">
        <Link to="/trending" className="block py-2 px-3 rounded hover:bg-gray-100">Trending</Link>
      </div>
    </aside>
  );
}
