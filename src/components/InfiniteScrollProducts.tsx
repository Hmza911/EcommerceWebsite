"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useDispatch } from "react-redux";
import { Product } from "@/app/types/product";
import { addItem } from "@/redux/slice";
import { setSelectedProduct } from "@/redux/productSlice";
import toast from "react-hot-toast";

interface Props {
  selectedCategory: string;
  limit?: number; // number of products to load per scroll
}

export default function InfiniteScrollProducts({
  selectedCategory,
  limit = 8,
}: Props) {
  const dispatch = useDispatch();

  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [displayedProducts, setDisplayedProducts] = useState<Product[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  // Fetch all products once
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        const data: Product[] = await res.json();
        setAllProducts(data);
      } catch (error) {
        console.error("Failed to fetch products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Update displayed products when category changes
  useEffect(() => {
    setPage(1);
    const filtered =
      selectedCategory === "all"
        ? allProducts
        : allProducts.filter((p) => p.category === selectedCategory);

    setDisplayedProducts(filtered.slice(0, limit));
    setHasMore(filtered.length > limit);
  }, [selectedCategory, allProducts, limit]);

  // Infinite scroll
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + document.documentElement.scrollTop + 1 >=
          document.documentElement.scrollHeight &&
        !loading &&
        hasMore
      ) {
        loadMore();
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [loading, hasMore]);

  const loadMore = () => {
    setLoading(true);

    setTimeout(() => {
      const filtered =
        selectedCategory === "all"
          ? allProducts
          : allProducts.filter((p) => p.category === selectedCategory);

      const nextPage = page + 1;
      const nextProducts = filtered.slice(0, nextPage * limit);

      setDisplayedProducts(nextProducts);
      setPage(nextPage);
      setHasMore(nextProducts.length < filtered.length);
      setLoading(false);
    }, 800); // smooth loader effect
  };

  const handleAddToCart = (product: Product) => {
    dispatch(addItem({ ...product, quantity: 1 }));
    toast.success("Item added to cart!");
  };

  return (
    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
      {displayedProducts.map((product) => (
        <div
          key={product.id}
          className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col justify-between hover:shadow-xl hover:scale-105 transition"
        >
          <Link
            href={`/detailpage/${product.id}`}
            onClick={() => dispatch(setSelectedProduct(product))}
          >
            <div className="p-4">
              <Image
                src={product.image}
                alt={product.title}
                width={300}
                height={300}
                className="rounded-md w-full h-64 object-cover"
              />
              <h2 className="text-lg font-semibold mt-4">{product.title}</h2>
              <p className="text-lg font-bold mt-2">Rs. {product.price}</p>
            </div>
          </Link>
          <button
            onClick={() => handleAddToCart(product)}
            className="bg-[#1d1e22] text-white py-2 mt-4 w-full hover:bg-[#feda6a] hover:text-black transition font-medium"
          >
            Add to Cart
          </button>
        </div>
      ))}

      {loading && (
        <p className="text-center col-span-full mt-4 text-lg">
          Loading more products...
        </p>
      )}
      {!hasMore && !loading && displayedProducts.length > 0 && (
        <p className="text-center col-span-full mt-4 text-lg">
          No more products
        </p>
      )}
    </div>
  );
}
