import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="hero">
      <p className="eyebrow">WELCOME TO SIMPLESHOP</p>
      <h1>Find something you’ll love.</h1>
      <p>Browse a product catalogue, open product details, and add your favourites to the cart.</p>
      <Link className="button-link" to="/products">Explore products</Link>
    </section>
  );
}