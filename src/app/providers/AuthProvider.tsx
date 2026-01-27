"use client";

import { onAuthStateChanged } from "firebase/auth";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { auth } from "@/app/Firebase/config";
import { setUser, logoutUser } from "@/redux/authSlice";
import { setCart, clearCart, loadCartFromStorage } from "@/redux/slice";

export default function AuthProvider({ children }: { children: React.ReactNode }) {
  const dispatch = useDispatch();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, user => {
      if (user) {
        // ✅ Set user in Redux
        dispatch(setUser({ uid: user.uid, email: user.email || "" }));

        // ✅ Load this user's cart from localStorage
        const items = loadCartFromStorage(user.uid);
        dispatch(setCart({ items, uid: user.uid }));
      } else {
        // ✅ Logout and clear cart in Redux (but keep localStorage)
        dispatch(logoutUser());
        dispatch(clearCart()); // Only clears Redux state, localStorage persists
      }
    });

    return () => unsubscribe();
  }, [dispatch]);

  return <>{children}</>;
}
