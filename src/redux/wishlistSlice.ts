import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Product } from "@/app/types/product";

/* Wishlist item shape */
export type WishlistItem = Product & {
  uid: string;
};

interface WishlistState {
  wishlistItems: WishlistItem[];
}

/* localStorage helpers */
export const loadWishlistFromStorage = (
  uid: string | null
): WishlistItem[] => {
  if (!uid) return [];
  const stored = localStorage.getItem(`wishlist_${uid}`);
  return stored ? JSON.parse(stored) : [];
};
//for saving wishlist to localstorage
export const saveWishlistToStorage = (
  uid: string | null,
  items: WishlistItem[]
) => {
  if (!uid) return;
  localStorage.setItem(`wishlist_${uid}`, JSON.stringify(items));
};

/* initial state */
const initialState: WishlistState = {
  wishlistItems: [],
};

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    setWishlist: (
      state,
      action: PayloadAction<{ items: WishlistItem[]; uid: string }>
    ) => {
      // Only keep items for the specific UID in Redux state
      const { items, uid } = action.payload;
      state.wishlistItems = items.filter((item) => item.uid === uid);
      saveWishlistToStorage(uid, state.wishlistItems);
    },

    toggleWishlist: (state, action: PayloadAction<WishlistItem>) => {
      const incoming = action.payload;

      // Ensure Redux only contains items for the current user (similar to cart)
      const userItems = state.wishlistItems.filter(
        (item) => item.uid === incoming.uid
      );

      const exists = userItems.find((item) => item.id === incoming.id);

      if (exists) {
        // Remove the item for this user
        state.wishlistItems = userItems.filter(
          (item) => item.id !== incoming.id
        );
      } else {
        // Add the new wishlist item for this user
        state.wishlistItems = [...userItems, incoming];
      }

      // Persist wishlist for this user to localStorage
      saveWishlistToStorage(incoming.uid, state.wishlistItems);
    },

    clearWishlist: (state) => {
      state.wishlistItems = [];
    },
  },
});

export const {
  toggleWishlist,
  setWishlist,
  clearWishlist,
} = wishlistSlice.actions;

export default wishlistSlice.reducer;
