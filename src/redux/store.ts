import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "@/redux/slice";
import productReducer from "@/redux/productSlice";
import wishlistSlice from "./wishlistSlice";

const store = configureStore({
  reducer: {
    cart: cartReducer,
    product: productReducer,
    wishlist: wishlistSlice,
  },
});

export default store;
export type RootState = ReturnType<typeof store.getState>;
