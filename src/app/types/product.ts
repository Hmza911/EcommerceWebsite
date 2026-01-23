// types/product.ts
export type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  image: string;
  quantity?: number;
  category?: string;
  uid ?: string;
};
