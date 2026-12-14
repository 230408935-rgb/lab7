import React from "react";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { login } from "../api/authApi.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { logIn, user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const destination = location.state?.from?.pathname || "/";

  if (user) {
    return <section><h1>You are already signed in.</h1><button onClick={() => navigate("/", { replace: true })}>Continue</button></section>;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const loggedInUser = await login(username, password);
      logIn(loggedInUser);
      navigate(destination, { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="login-panel">
      <p className="eyebrow">ACCOUNT</p>
      <h1>Sign in</h1>
      <p className="muted">Demo password: <strong>demo123456</strong>. Use the demo username configured in <code>src/api/authApi.js</code>.</p>
      <form onSubmit={handleSubmit}>
        <label>Student email
          <input type="email" value={username} onChange={(event) => setUsername(event.target.value)} required />
        </label>
        <label>Password
          <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required />
        </label>
        {error && <p className="error">{error}</p>}
        <button type="submit" disabled={loading}>{loading ? "Signing in…" : "Sign in"}</button>
      </form>
    </section>
  );
}