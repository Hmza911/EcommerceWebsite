"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "@/redux/store"; //  correct import
import axios from "axios";
import Image from "next/image";

import { addItem } from "@/redux/slice";
import { Product } from "@/app/types/product";

export default function ProductDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const dispatch = useDispatch();

  //for the filteration of

  // Get selected product from Redux
  const selectedProduct = useSelector(
    (state: RootState) => state.product.selectedProduct
  );

  // Local state
  const [product, setProduct] = useState<Product | null>(
    selectedProduct || null
  );
  const [loading, setLoading] = useState(!selectedProduct);
  const [quantity, setQuantity] = useState(1);

  // Fetch product from API only if Redux doesn't have it
  useEffect(() => {
    if (!selectedProduct) {
      const fetchProduct = async () => {
        try {
          const res = await axios.get(`http://localhost:3000/products/${id}`);
          setProduct(res.data);
        } catch (error) {
          console.error("Error fetching product:", error);
          setProduct(null);
        } finally {
          setLoading(false);
        }
      };

      fetchProduct();
    } else {
      setLoading(false); // data is already in Redux
    }
  }, [id, selectedProduct]);

  if (loading)
    return <div className="text-center mt-20 text-xl">Loading...</div>;

  if (!product)
    return (
      <div className="text-center mt-20 text-xl font-semibold">
        Product not found!
      </div>
    );

  const handleAddToCart = () => {
    dispatch(addItem({ ...product, quantity }));
    router.push("/cart");
  };

  return (
  <div className="min-h-screen bg-[#a7f697] px-4 py-10">
    <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* IMAGE SECTION */}
        <div className="bg-gray-50 p-8 flex items-center justify-center">
          <div className="relative group">
            <Image
              src={product.image}
              alt={product.title}
              width={420}
              height={420}
              className="object-contain transition-transform duration-300 group-hover:scale-105"
            />
            <span className="absolute top-4 left-4 bg-green-100 text-green-700 text-sm font-semibold px-3 py-1 rounded-full">
              In Stock
            </span>
          </div>
        </div>

        {/* DETAILS SECTION */}
        <div className="p-8 flex flex-col justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-3">
              {product.title}
            </h1>

            <p className="text-gray-600 leading-relaxed mb-6">
              {product.description}
            </p>

            <div className="flex items-center gap-4 mb-6">
              <span className="text-3xl font-extrabold text-blue-600">
                Rs. {product.price}
              </span>
              <span className="text-sm text-gray-500 line-through">
                Rs. {product.price + 500}
              </span>
              <span className="text-sm bg-red-100 text-red-600 px-2 py-1 rounded">
                Sale
              </span>
            </div>
          </div>

          {/* ACTIONS */}
          <div className="space-y-6">
            {/* Quantity Selector */}
            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">
                Quantity
              </p>
              <div className="inline-flex items-center border rounded-lg overflow-hidden">
                <button
                  className="px-4 py-2 text-lg font-bold hover:bg-gray-100"
                  onClick={() => setQuantity(quantity > 1 ? quantity - 1 : 1)}
                >
                  −
                </button>
                <span className="px-6 font-semibold">{quantity}</span>
                <button
                  className="px-4 py-2 text-lg font-bold hover:bg-gray-100"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  +
                </button>
              </div>
            </div>

            {/* Add to Cart */}
            <button
              onClick={handleAddToCart}
              className="w-full bg-blue-600 text-white py-3 rounded-xl text-lg font-semibold
                         hover:bg-blue-700 active:scale-95 transition-all"
            >
              🛒 Add to Cart
            </button>

            <button
              onClick={() => router.back()}
              className="w-full border border-gray-300 py-3 rounded-xl font-medium
                         hover:bg-gray-50 transition"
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
