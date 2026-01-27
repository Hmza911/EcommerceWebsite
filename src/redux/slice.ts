import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Product } from "@/app/types/product";

//very imp interface to see the shape of cart item
export type CartItem = Product & {
  quantity: number;
  uid: string;
};

interface CartState {
  cartItems: CartItem[];
}

/* LocalStorage helpers */
export const loadCartFromStorage = (uid: string | null): CartItem[] => {
  if (!uid) return [];
  const stored = localStorage.getItem(`cart_${uid}`);
  return stored ? JSON.parse(stored) : [];
};

export const saveCartToStorage = (uid: string | null, cartItems: CartItem[]) => {
  if (!uid) return;
  localStorage.setItem(`cart_${uid}`, JSON.stringify(cartItems));
};

/* Initial state */
const initialState: CartState = {
  cartItems: [], // load dynamically after login
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    setCart: (state, action: PayloadAction<{ items: CartItem[]; uid: string }>) => {
      // Only set items for the specific UID
      state.cartItems = action.payload.items.filter(item => item.uid === action.payload.uid);
      saveCartToStorage(action.payload.uid, state.cartItems);
    },
    addItem: (state, action: PayloadAction<CartItem>) => {
      const incoming = action.payload;
      // Ensure Redux only contains items for the current user
      const userItems = state.cartItems.filter(i => i.uid === incoming.uid);
      
      const existing = userItems.find(i => i.id === incoming.id);
      if (existing) {
        existing.quantity += incoming.quantity ?? 1;
        state.cartItems = userItems;
      } else {
        state.cartItems = [...userItems, incoming];
      }

      // Save items for this UID to localStorage
      saveCartToStorage(incoming.uid, state.cartItems);
    },
    removeItem: (state, action: PayloadAction<{ id: number; uid: string }>) => {
      // Ensure Redux only contains items for the current user
      const userItems = state.cartItems.filter(i => i.uid === action.payload.uid);
      state.cartItems = userItems.filter(
        i => i.id !== action.payload.id
      );
      saveCartToStorage(action.payload.uid, state.cartItems);
    },
    increaseQuantity: (state, action: PayloadAction<{ id: number; uid: string }>) => {
      // Ensure Redux only contains items for the current user
      const userItems = state.cartItems.filter(i => i.uid === action.payload.uid);
      const item = userItems.find(i => i.id === action.payload.id);
      if (item) item.quantity += 1;
      state.cartItems = userItems;
      saveCartToStorage(action.payload.uid, state.cartItems);
    },
    decreaseQuantity: (state, action: PayloadAction<{ id: number; uid: string }>) => {
      // Ensure Redux only contains items for the current user
      const userItems = state.cartItems.filter(i => i.uid === action.payload.uid);
      const item = userItems.find(i => i.id === action.payload.id);
      if (item) {
        if (item.quantity > 1) {
          item.quantity -= 1;
          state.cartItems = userItems;
        } else {
          state.cartItems = userItems.filter(i => i.id !== action.payload.id);
        }
      } else {
        state.cartItems = userItems;
      }
      saveCartToStorage(action.payload.uid, state.cartItems);
    },
    clearCart: (state) => {
      // Only clear Redux state, don't remove localStorage
      // localStorage persists per user and will be loaded on next login
      state.cartItems = [];
    },
  },
});

export const { addItem, removeItem, increaseQuantity, decreaseQuantity, setCart, clearCart } =
  cartSlice.actions;
export default cartSlice.reducer;
