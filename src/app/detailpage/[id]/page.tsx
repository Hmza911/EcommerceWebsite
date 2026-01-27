"use client";

import { useParams, useRouter } from "next/navigation";
import Image from "next/image";

import { LoaderOne } from "@/components/ui/loader";

// Custom hooks
import useProduct from "@/hooks/useProduct";
import useQuantity from "@/hooks/useQuantity";
import useAddToCart from "@/hooks/useAddToCart";

export default function ProductDetailPage() {
  const { id } = useParams();
  const router = useRouter();

  const { product, loading } = useProduct(id);
  const { quantity, setQuantity } = useQuantity(1, 5);
  const addToCart = useAddToCart();

  if (loading)
    return (
      <div className="flex items-center justify-center h-[45vh]">
        <LoaderOne />
      </div>
    );

  if (!product)
    return (
      <div className="text-center mt-12 text-base sm:text-lg font-semibold">
        Product not found!
      </div>
    );

  return (
    <div className="min-h-screen bg-[#a7f697] px-2 sm:px-3 py-3 sm:py-6">
      <div className="max-w-3xl sm:max-w-4xl mx-auto bg-white rounded-xl shadow-md overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-5">
          {/* IMAGE SECTION */}
          <div className="bg-gray-50 p-3 sm:p-5 flex items-center justify-center">
            <div className="relative w-full max-w-[260px] sm:max-w-xs group">
              <Image
                src={product.image}
                alt={product.title}
                width={300}
                height={300}
                className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
              <span className="absolute top-2 left-2 bg-green-100 text-green-700 text-[10px] sm:text-xs font-semibold px-1.5 py-0.5 rounded-full">
                In Stock
              </span>
            </div>
          </div>

          {/* DETAILS SECTION */}
          <div className="p-3 sm:p-5 flex flex-col justify-between">
            <div>
              <h1 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
                {product.title}
              </h1>

              <p className="text-gray-600 leading-relaxed mb-3 text-xs sm:text-sm">
                {product.description}
              </p>

              <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-3">
                <span className="text-lg sm:text-xl font-extrabold text-blue-600">
                  Rs. {product.price}
                </span>
                <span className="text-xs text-gray-500 line-through">
                  Rs. {product.price + 500}
                </span>
                <span className="text-xs bg-red-100 text-red-600 px-1.5 py-0.5 rounded">
                  Sale
                </span>
              </div>
            </div>

            {/* ACTIONS */}
            <div className="space-y-2 sm:space-y-3">
              {/* Quantity Selector */}
              <div>
                <p className="text-xs sm:text-sm font-medium text-gray-700 mb-1">
                  Quantity
                </p>
                <div className="inline-flex items-center border rounded-lg overflow-hidden text-xs sm:text-sm">
                  <button
                    className="px-2 py-1 font-bold hover:bg-gray-100"
                    onClick={() => setQuantity(quantity > 1 ? quantity - 1 : 1)}
                  >
                    −
                  </button>
                  <span className="px-2 sm:px-3 font-semibold">{quantity}</span>
                  <button
                    className="px-2 py-1 font-bold hover:bg-gray-100"
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Add to Cart */}
              <button
                onClick={() => addToCart(product, quantity, String(product.uid), )}
                className="w-full bg-blue-600 text-white py-2 rounded-lg text-xs sm:text-sm font-semibold
                           hover:bg-blue-700 active:scale-95 transition-all"
              >
                🛒 Add to Cart
              </button>

              <button
                onClick={() => router.back()}
                className="w-full border border-gray-300 py-2 rounded-lg font-medium
                           hover:bg-gray-50 transition text-xs sm:text-sm"
              >
                ← Back to Products
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
