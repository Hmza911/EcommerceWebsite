"use client";

import React, { useEffect } from "react";
import ProductCard from "@/components/ui/ProductCard";
import { Heart, } from "lucide-react";
import useAddToWishlist from "./useAddToWishlist";
import { useSelector } from "react-redux";
import { Product } from "../types/product";
import { useRouter } from "next/navigation";
import { LoaderOne } from "../../components/ui/loader";
import useAddToCart from "@/hooks/useAddToCart";
import { RootState } from "@/redux/store";

export default function WishlistPage() {
  const { wishlistItems } = useAddToWishlist(); // wishlist hook
  const router = useRouter();
  const addToCart = useAddToCart();
  const user = useSelector((state: RootState) => state.auth.user);

  // Redirect if not logged in (auth state is managed globally by AuthProvider)
  useEffect(() => {
    if (!user?.uid) router.push("/loginpage");
  }, [user?.uid, router]);

  if (!user?.uid) {
    return (
      <div className="flex items-center justify-center h-[70vh]">
        <LoaderOne />
      </div>
    );
  }

  if (!wishlistItems.length) {
    return (
      <div className=" bg-white dark:bg-gray-800 text-black dark:text-white flex flex-col items-center justify-center h-[70vh] text-center px-4">
        <Heart className="text-red-400 w-16 h-16 mb-4 animate-pulse" />
        <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-200 mb-2">
          Your Wishlist is Empty
        </h2>
        <p className="text-gray-500 dark:text-gray-400 max-w-md">
          You haven’t added any products yet. Browse the store and add your
          favorite items to your wishlist for easy access later.
        </p>
      </div>
    );
  }

  const handleAddToCart = (product: Product) => {
    addToCart(product, 1);
  };

  return (
    <div className="px-4 py-6">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-6">
        My Wishlist
      </h1>
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {wishlistItems.map((product: Product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={() => handleAddToCart(product)}
          />
        ))}
      </div>
    </div>
  );
}
