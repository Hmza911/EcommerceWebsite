"use client";

import { useState, useEffect, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Product } from "@/app/types/product";
import { addItem } from "@/redux/slice";
import { RootState } from "@/redux/store";
import toast from "react-hot-toast";
import { LoaderOne } from "../../components/ui/loader";
import ProductCard from "@/components/ui/ProductCard";
import useFetchProducts from "@/hooks/useFetchProducts";

interface Props {
  selectedCategory: string;
  limit?: number;
}

export default function InfiniteScrollProducts({
  selectedCategory = "all",
  limit = 8,
}: Props) {
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.user);

  // API data
  const { allProducts, loading } = useFetchProducts();

  // minimal state
  const [page, setPage] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);

  // reset page when category changes
  useEffect(() => {
    setPage(1);
  }, [selectedCategory]);

  // derived data (NO STATE)
  const filteredProducts =
    selectedCategory === "all"
      ? allProducts
      : allProducts.filter((p) => p.category === selectedCategory);

  const displayedProducts = filteredProducts.slice(0, page * limit);
  const hasMore = displayedProducts.length < filteredProducts.length;

  // load more
  const loadMore = useCallback(() => {
    if (loadingMore || !hasMore) return;

    setLoadingMore(true);

    setTimeout(() => {
      setPage((prev) => prev + 1);
      setLoadingMore(false);
    }, 800);
  }, [loadingMore, hasMore]);

  // scroll listener
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 10 &&
        !loadingMore &&
        hasMore
      ) {
        loadMore();
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [loadMore, loadingMore, hasMore]);

  // add to cart
  const handleAddToCart = useCallback(
    (product: Product) => {
      if (!user?.uid) {
        toast.error("Please login first");
        return;
      }
      dispatch(addItem({ ...product, quantity: 1, uid: user.uid }));
      toast.success("Item added to cart!");
    },
    [dispatch, user?.uid],
  );

  return (
    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-2 md:px-0">
      {displayedProducts.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={handleAddToCart}
        />
      ))}

      {/* API loader */}
      {loading && (
        <div className="col-span-full flex justify-center mt-8">
          <LoaderOne />
        </div>
      )}

      {/* infinite loader */}
      {loadingMore && (
        <div className="col-span-full flex justify-center mt-8">
          <LoaderOne />
        </div>
      )}

      {!hasMore && !loadingMore && displayedProducts.length > 0 && (
        <p className="text-center col-span-full mt-6 text-gray-500 font-medium text-lg">
          No more products
        </p>
      )}
    </div>
  );
}
