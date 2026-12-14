import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { useCartStore } from "../store/cartStore.js";

export default function NavBar({ theme, onToggleTheme }) {
  const { user, logOut } = useAuth();
  const itemCount = useCartStore((state) =>
    state.items.reduce((sum, item) => sum + item.quantity, 0)
  );
  const navigate = useNavigate();

  function handleLogout() {
    logOut();
    navigate("/", { replace: true });
  }

  return (
    <header className="navbar">
      <NavLink className="brand" to="/">SimpleShop</NavLink>
      <nav className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/products">Products</NavLink>
        <NavLink to="/cart">Cart ({itemCount})</NavLink>
        {user ? (
          <span className="user-area">
            <span>{user.username}</span>
            <button className="small-button" onClick={handleLogout}>Logout</button>
          </span>
        ) : (
          <NavLink to="/login">Login</NavLink>
        )}
        <button className="small-button" onClick={onToggleTheme}>
          {theme === "light" ? "Dark mode" : "Light mode"}
        </button>
      </nav>
    </header>
  );
}