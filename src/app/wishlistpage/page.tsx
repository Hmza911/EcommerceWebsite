"use client";

import React, { useEffect, useState } from "react";
import ProductCard from "@/components/ui/ProductCard";
import { Heart, } from "lucide-react";
import useAddToWishlist from "./useAddToWishlist";
import { useDispatch } from "react-redux";
import { addItem } from "@/redux/slice"; // cart slice
import { Product } from "../types/product";
import { auth } from "@/app/Firebase/config";
import { onAuthStateChanged } from "firebase/auth";
import { useRouter } from "next/navigation";
import { LoaderOne } from "../../components/ui/loader";

export default function WishlistPage() {
  const { wishlistItems } = useAddToWishlist(); // wishlist hook
  const dispatch = useDispatch();
  const router = useRouter();

  const [currentUserUID, setCurrentUserUID] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Listen for Firebase auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setCurrentUserUID(user.uid);
      } else {
        router.push("/loginpage"); // redirect if not logged in
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [router]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[70vh]">
        <LoaderOne />
      </div>
    );
  }

  if (!wishlistItems.length) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] text-center px-4">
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
    if (!currentUserUID) return;

    // Dispatch addItem with UID
    dispatch(addItem({ ...product, quantity: 1, uid: currentUserUID }));

    router.push("/cart"); // navigate to cart page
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
