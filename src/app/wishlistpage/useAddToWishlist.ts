"use client";

import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import {
  toggleWishlist as toggleWishlistAction,
  loadWishlistFromStorage,
  setWishlist,
} from "@/redux/wishlistSlice";
import { Product } from "@/app/types/product";

export default function useAddToWishlist() {
  const dispatch = useDispatch();

  // Current logged-in user
  const user = useSelector((state: RootState) => state.auth.user);

  // Raw wishlist items from Redux (may contain items for multiple users)
  const allWishlistItems = useSelector(
    (state: RootState) => state.wishlist.wishlistItems || []
  );

  // Load wishlist from localStorage whenever the UID changes (login/logout)
  useEffect(() => {
    if (!user?.uid) {
      // Clear wishlist in Redux for logged-out state
      dispatch(setWishlist({ items: [], uid: "" }));
      return;
    }

    const storedItems = loadWishlistFromStorage(user.uid);
    dispatch(setWishlist({ items: storedItems, uid: user.uid }));
  }, [user?.uid, dispatch]);

  // Derive wishlist only for the current user
 const wishlistItems = useMemo(() => {
  if (!user) return [];
  return allWishlistItems.filter((item) => item.uid === user.uid);
}, [allWishlistItems, user]);


  // Check if a product is already wishlisted for the current user
  const isWishlisted = (productId: number) =>
    wishlistItems.some((p) => p.id === productId);

  // Toggle wishlist for current user
  const toggleWishlist = (product: Product) => {
    if (!user?.uid) {
      alert("Please login first to manage your wishlist.");
      return;
    }

    dispatch(toggleWishlistAction({ ...product, uid: user.uid }));
  };

  return { wishlistItems, isWishlisted, toggleWishlist };
}
