"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/app/types/product";
import { useDispatch } from "react-redux";
import { setSelectedProduct } from "@/redux/productSlice";
import { Heart } from "lucide-react"; // Lucide icon
import useWishlist from "@/app/wishlistpage/useAddToWishlist"; // your custom hook
interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}
///data is comingforn the types/product
const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const dispatch = useDispatch();
  const { isWishlisted, toggleWishlist } = useWishlist();

  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl shadow-md hover:shadow-xl overflow-hidden flex flex-col transition-transform duration-300 hover:-translate-y-1 relative">
      {/* Product Link */}
      <Link
        href={`/detailpage/${product.id}`}
        onClick={() => dispatch(setSelectedProduct(product))}
        className="flex-1 flex flex-col"
      >
        {/* Product Image */}
        <div className="relative w-full h-64 overflow-hidden rounded-t-xl bg-gray-100 dark:bg-gray-800">
          <Image
            src={product.image}
            alt={product.title}
            fill
            className="object-contain p-4 transition-transform duration-300 hover:scale-105"
          />

          {/* Wishlist Button */}
          <div className="absolute top-2 right-2 z-10">
            <button
              onClick={(e) => {
                e.preventDefault(); // prevent any link navigation
                if (product.uid) {
                  toggleWishlist({ ...product, uid: product.uid }); // add/remove from wishlist
                } else {
                  alert("Please login to manage your wishlist.");
                }
              }}
              className={`p-2 rounded-full transition-all duration-300 
          ${
            isWishlisted(product.id)
              ? "bg-red-100 text-red-600"
              : "bg-gray-100 text-gray-400 hover:bg-red-100 hover:text-red-600"
          } 
          shadow-md hover:scale-110 focus:outline-none`}
              aria-label={
                isWishlisted(product.id)
                  ? "Remove from wishlist"
                  : "Add to wishlist"
              }
            >
              <Heart />
            </button>
          </div>
        </div>

        {/* Product Info */}
        <div className="p-4 flex-1 flex flex-col justify-between">
          <h2 className="text-md sm:text-lg font-semibold text-gray-800 dark:text-gray-100 line-clamp-2">
            {product.title}
          </h2>
          <p className="text-lg font-bold text-gray-900 dark:text-white mt-2">
            Rs. {product.price}
          </p>
        </div>
      </Link>

      {/* Add to Cart Button */}
      <button
        onClick={() => onAddToCart(product)}
        className="bg-linear-to-r from-gray-700 to-gray-900 text-white py-2 mt-2 w-full font-medium rounded-b-xl hover:from-[#feda6a] hover:to-[#f7cd51] hover:text-black transition-colors duration-300 shadow-md hover:shadow-lg"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default React.memo(ProductCard);
