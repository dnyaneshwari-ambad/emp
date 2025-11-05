import React from "react";

export default function Footer() {
  return (
    <footer className="text-center py-6 text-gray-500 text-sm mt-6 border-t">
      © {new Date().getFullYear()} YT Clone — built by you
    </footer>
  );
}
