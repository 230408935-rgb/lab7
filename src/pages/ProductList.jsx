import React from "react";

import { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { fetchProducts } from "../api/productsApi.js";
import useFetch from "../hooks/useFetch.js";
import ProductCard from "../components/ProductCard.jsx";

export default function ProductList() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const category = searchParams.get("category") || "";

  const loadProducts = useCallback((signal) => fetchProducts(signal), []);
  const { loading, error, data: products } = useFetch(loadProducts, []);

  const categories = useMemo(
    () => [...new Set((products || []).map((product) => product.category))].sort(),
    [products]
  );

  // Filtered products are derived during render, not copied into component state.
  const filteredProducts = (products || []).filter((product) => {
    const matchesTitle = product.title.toLowerCase().includes(query.toLowerCase());
    const matchesCategory = !category || product.category === category;
    return matchesTitle && matchesCategory;
  });

  function updateFilter(key, value) {
    const nextParams = new URLSearchParams(searchParams);
    if (value) nextParams.set(key, value);
    else nextParams.delete(key);
    setSearchParams(nextParams);
  }

  if (loading) return <p>Loading products…</p>;
  if (error) return <p className="error">Could not load products: {error}</p>;

  return (
    <section>
      <div className="page-heading">
        <div>
          <p className="eyebrow">OUR CATALOGUE</p>
          <h1>Products</h1>
        </div>
      </div>

      <div className="filters">
        <label>
          Search by title
          <input
            type="search"
            value={query}
            onChange={(event) => updateFilter("q", event.target.value)}
            placeholder="Search products…"
          />
        </label>
        <label>
          Category
          <select value={category} onChange={(event) => updateFilter("category", event.target.value)}>
            <option value="">All categories</option>
            {categories.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </label>
      </div>

      {filteredProducts.length === 0 ? (
        <p>No products match your filters.</p>
      ) : (
        <div className="product-grid">
          {filteredProducts.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      )}
    </section>
  );
}