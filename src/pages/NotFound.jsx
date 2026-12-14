import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="not-found">
      <p className="eyebrow">404 ERROR</p>
      <h1>Page not found</h1>
      <p>The page you requested does not exist.</p>
      <Link className="button-link" to="/">Return home</Link>
    </section>
  );
}