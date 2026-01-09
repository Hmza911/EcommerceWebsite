"use client";

import { useState } from "react";
import InfiniteScrollProducts from "@/components/InfiniteScrollProducts";

export default function ProductPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    "all",
    "men's clothing",
    "women's clothing",
    "jewelery",
    "electronics",
  ];

  return (
    <div className="bg-[#393f4d] min-h-screen mt-14 sm:mt-16 py-6 sm:py-10">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        {/* HEADING */}
        <h1 className="text-2xl text-[#feda6a] sm:text-3xl lg:text-4xl font-bold mb-5 sm:mb-6 text-center">
          Our Products
        </h1>

        {/* CATEGORY FILTER */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 md:gap-4 mb-6 sm:mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 sm:px-4 py-2 text-xs sm:text-sm md:text-base rounded-full font-medium transition whitespace-nowrap ${
                selectedCategory === cat
                  ? "bg-[#1d1e22] text-white"
                  : "bg-white text-black border border-gray-300 hover:bg-gray-100"
              }`}
            >
              {cat.toUpperCase()}
            </button>
          ))}
        </div>

        {/* PRODUCTS */}
        <InfiniteScrollProducts selectedCategory={selectedCategory} limit={8} />
      </div>
    </div>
  );
}
