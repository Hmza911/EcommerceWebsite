import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Product } from "@/app/types/product";

export type CartItem = Product & { quantity: number };

interface CartState {
  cartItems: CartItem[];
}

/*  Local Storage Helpers */

const loadCartFromStorage = (): CartItem[] => {
  if (typeof window === "undefined") return [];
  const storedCart = localStorage.getItem("cart");
  return storedCart ? JSON.parse(storedCart) : [];
};

const saveCartToStorage = (cartItems: CartItem[]) => {
  if (typeof window === "undefined") return;
  localStorage.setItem("cart", JSON.stringify(cartItems));
};

/* ===========
   Initial State
============== */

const initialState: CartState = {
  cartItems: loadCartFromStorage(),
};

/* 
   Slice
========================= */

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    setCart: (state, action: PayloadAction<CartItem[]>) => {
      state.cartItems = action.payload;
      saveCartToStorage(state.cartItems);
    },

    addItem: (state, action: PayloadAction<Product>) => {
      const incomingItem = action.payload;
      const quantity = incomingItem.quantity ?? 1;

      const item = state.cartItems.find((i) => i.id === incomingItem.id);

      if (item) {
        item.quantity += quantity;
      } else {
        state.cartItems.push({
          ...incomingItem,
          quantity,
        });
      }

      saveCartToStorage(state.cartItems);
    },

    removeItem: (state, action: PayloadAction<number>) => {
      state.cartItems = state.cartItems.filter((i) => i.id !== action.payload);

      saveCartToStorage(state.cartItems);
    },

    increaseQuantity: (state, action: PayloadAction<number>) => {
      const item = state.cartItems.find((i) => i.id === action.payload);
      if (item) item.quantity += 1;

      saveCartToStorage(state.cartItems);
    },

    decreaseQuantity: (state, action: PayloadAction<number>) => {
      const item = state.cartItems.find((i) => i.id === action.payload);

      if (item) {
        if (item.quantity > 1) {
          item.quantity -= 1;
        } else {
          state.cartItems = state.cartItems.filter(
            (i) => i.id !== action.payload,
          );
        }
      }

      saveCartToStorage(state.cartItems);
    },
  },
});

export const {
  addItem,
  removeItem,
  increaseQuantity,
  decreaseQuantity,
  setCart,
} = cartSlice.actions;

export default cartSlice.reducer;
