export type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  inStock: boolean;
};

export type ProductCardProps = {
  product: Product;
};