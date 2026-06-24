import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="bg-[#7e33e0] text-white p-4 shadow-md flex justify-between items-center">
      <div className="font-bold text-xl text-[#fb2e86]">🛒 Hekto E-commerce</div>
      <nav className="space-x-6 text-sm font-medium">
        <Link to="/" className="hover:text-[#fb2e86] transition-colors">Home</Link>
        <Link to="/signup" className="hover:text-[#fb2e86] transition-colors">Signup</Link>
      </nav>
    </header>
  );
}