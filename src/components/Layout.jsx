import React from "react";
import { Outlet } from "react-router-dom";
import NavBar from "./NavBar.jsx";
import useLocalStorage from "../hooks/useLocalStorage.js";

export default function Layout() {
  const [theme, setTheme] = useLocalStorage("assignment7-theme", "light");

  function toggleTheme() {
    setTheme((current) => (current === "light" ? "dark" : "light"));
  }

  return (
    <div className={`app ${theme}`}>
      <NavBar theme={theme} onToggleTheme={toggleTheme} />
      <main className="container">
        <Outlet />
      </main>
      <footer className="footer">Assignment 7 · React Online Shop</footer>
    </div>
  );
}