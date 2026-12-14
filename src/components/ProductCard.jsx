import React from "react";

import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <article className="product-card">
      <Link to={`/products/${product.id}`} className="product-image-link">
        <img src={product.thumbnail} alt={product.title} />
      </Link>
      <div className="product-card-body">
        <p className="muted">{product.category}</p>
        <h3><Link to={`/products/${product.id}`}>{product.title}</Link></h3>
        <strong>${product.price.toFixed(2)}</strong>
        <Link className="button-link" to={`/products/${product.id}`}>View details</Link>
      </div>
    </article>
  );
}