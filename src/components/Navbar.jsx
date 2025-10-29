import React from "react";
import { Link, NavLink } from "react-router-dom";
import Button from "./ui/Button.jsx";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-ink/60 border-b border-white/10">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="font-extrabold text-xl tracking-tight">
          Blue<span className="text-brand-400">Market</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <NavLink to="/" className={({isActive}) => isActive ? "text-white" : "text-white/70 hover:text-white"}>Home</NavLink>
          <NavLink to="/upload" className={({isActive}) => isActive ? "text-white" : "text-white/70 hover:text-white"}>Upload</NavLink>
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/login"><Button variant="secondary" className="px-3 py-1.5">Login</Button></Link>
          <Link to="/register"><Button className="px-3 py-1.5">Registrieren</Button></Link>
        </div>
      </div>
    </header>
  );
}
