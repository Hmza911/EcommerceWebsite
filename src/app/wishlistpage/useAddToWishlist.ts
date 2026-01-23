"use client";

import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { addToWishlist, removeFromWishlist } from "@/redux/wishlistSlice";
import { Product } from "@/app/types/product";

export default function useAddToWishlist() {
  const dispatch = useDispatch();
  const wishlistItems = useSelector((state: RootState) => state.wishlist.items);

  // Check if product is already in wishlist
  const isWishlisted = (productId: number) =>
    wishlistItems.some((p) => p.id === productId);

  // Toggle wishlist status
  const toggleWishlist = (product: Product) => {
    console.log("Toggling:", product.id);
    console.log("Currently wishlisted?", isWishlisted(product.id));

    if (isWishlisted(product.id)) {
      console.log("Removing from wishlist");

      dispatch(removeFromWishlist(product.id));
    } else {
      console.log("Adding to wishlist");

      dispatch(addToWishlist(product));
    }
  };

  return { wishlistItems, isWishlisted, toggleWishlist };
}
