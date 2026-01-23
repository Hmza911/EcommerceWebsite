import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Product } from "@/app/types/product";
///iterface 
interface WishlistState {
  items: Product[];
}
////initialState 
const initialState: WishlistState = {
  items: [],
};
///createSlice /reducers
const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    //add product to wishlist
    addToWishlist: (state, action: PayloadAction<Product>) => {
      // Prevent duplicates
      const exists = state.items.find((item) => item.id === action.payload.id);
      if (!exists) state.items.push(action.payload);
    },

  ////remove product form wishlist
    removeFromWishlist: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    //set entire wishlist
    setWishlist: (state, action: PayloadAction<Product[]>) => {
      state.items = action.payload;
    },
  },
});

export const { addToWishlist, removeFromWishlist, setWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;
