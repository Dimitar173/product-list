import { useState } from "react";

import products from "../../data/products.json";
import type { Product } from "../../types/product";
import ProductCard from "./ProductCard";
import { useDebounce } from "../../hooks/useDebounce";


function ProductList() {
    const [searchTerm, setSearchTerm] = useState("");
    const [categoryFilter, setCategoryFilter] = useState("All");
    const [inStockOnly, setInStockOnly] = useState(false);
    const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

    const debouncedSearch = useDebounce(searchTerm, 400);

  //filter products based on search term, category, and stock status
    const filteredProducts = products.filter((product: Product) => {
      const matchesSearch =
        !debouncedSearch || product.name.includes(debouncedSearch);

      const matchesCategory =
        categoryFilter === "All" || product.category === categoryFilter;

      const matchesStock =
        !inStockOnly || product.inStock;

      return matchesSearch && matchesCategory && matchesStock;
    });

  // sort a copy of filtered products by price to avoid mutating the original data
    const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOrder === "asc") {
        return a.price - b.price;
    } else {
        return b.price - a.price;
    }
    });

 return (
    <div className="p-6">
      <h1 className="text-2xl text-blue-500 mb-4">Product List</h1>

      <div className="flex flex-wrap gap-4 mb-6">
            <input
            type="text"
            placeholder="Search by name"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="border rounded px-3 py-2 transition"

            />

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="border rounded px-3 py-2 transition"

        >
          <option value="All">All</option>
          <option value="Accessories">Accessories</option>
          <option value="Displays">Displays</option>
        </select>

        <select
        value={sortOrder}
        onChange={(e) => setSortOrder(e.target.value as "asc" | "desc")}
        className="border rounded px-3 py-2 transition"

        >
        <option value="asc">Price: Low → High</option>
        <option value="desc">Price: High → Low</option>
        </select>

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
          />
          In Stock Only
        </label>
      </div>

      <div className="flex flex-wrap gap-4">
      {sortedProducts.length === 0 ? (
        <p className="text-gray-500 w-full text-center">
        No products found
      </p>
       ) : (
         sortedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
         ))
      )}
      </div>
    </div>
  );
}

export default ProductList;