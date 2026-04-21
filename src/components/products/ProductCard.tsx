import type { ProductCardProps } from "../../types/product";

function ProductCard({ product }: ProductCardProps) {
  const { name, category, price, inStock } = product;
  //for out of stock items to provide visual feedback
  const isOutOfStock = !inStock;

  return (
    <div
      className={`border rounded-lg p-4 w-56 shadow-sm ${
        isOutOfStock ? "opacity-50" : ""
      }`}
    >
      <h2 className="font-semibold text-lg mb-2">{name}</h2>

      <p className="text-sm text-gray-600">
        Category: {category}
      </p>

      <p className="text-sm">
        Price: $
        {typeof price === "number" ? price.toFixed(2) : "N/A"}
      </p>

      <p
        className={`mt-2 text-sm font-medium ${
          inStock ? "text-green-600" : "text-red-500"
        }`}
      >
        {inStock ? "In Stock" : "Out of Stock"}
      </p>
    </div>
  );
}

export default ProductCard;