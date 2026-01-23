import { configureStore, combineReducers } from "@reduxjs/toolkit";
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";
import storage from "redux-persist/lib/storage";

import cartReducer from "@/redux/slice";
import productReducer from "@/redux/productSlice";
import wishlistReducer from "@/redux/wishlistSlice";
import authReducer from "@/redux/authSlice";

// 🔹 Combine reducers
const rootReducer = combineReducers({
  auth: authReducer, //  UID stored here
  cart: cartReducer,
  product: productReducer,
  wishlist: wishlistReducer,
});

// 🔹 Persist config
const persistConfig = {
  key: "root",
  storage,
  whitelist: ["auth", "cart", "wishlist"], //persist only important slices
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

// 🔹 Store
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);

// 🔹 Types
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
