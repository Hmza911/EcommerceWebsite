import { Product } from "@/app/types/product";

export type CartItem = Product & {
  quantity: number;
};

export type CartState = {
  carts: Record<string, CartItem[]>; // 🔑 THIS IS THE KEY
};
