"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import useCart from "@/hooks/useCart";
import ThemeToggleButton from "@/components/ThemeToggleButton";

export default function CartPage() {
  const router = useRouter();
  const { cartItems, totalPrice, handleDecrease, handleIncrease } = useCart();

  return (
    <div className="bg-[#a7f697] dark:bg-gray-900 text-black dark:text-white min-h-screen py-10 relative">
      {/* Floating Theme Toggle */}
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggleButton />
      </div>

      <div className="max-w-5xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8 text-center text-gray-800 dark:text-[#feda6a]">
          Your Shopping Cart
        </h1>

        {cartItems.length === 0 ? (
          <p className="text-center text-gray-500 dark:text-gray-300 text-lg mt-10">
            Your cart is empty
          </p>
        ) : (
          <>
            <div className="space-y-6">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col md:flex-row items-center gap-4 p-4 bg-white dark:bg-gray-800 text-black dark:text-white rounded-xl shadow hover:shadow-lg transition-shadow duration-200"
                >
                  {/* Product Image */}
                  <div className="w-full md:w-24 h-48 md:h-24 relative rounded-lg overflow-hidden shrink-0">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="flex-1 flex flex-col gap-2">
                    <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
                      {item.title}
                    </h2>
                    <p className="text-gray-500 dark:text-gray-300 mt-1">
                      Rs {item.price}
                    </p>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-3 mt-3">
                      <button
                        onClick={() => handleDecrease(item)}
                        className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-red-500 hover:text-white transition"
                      >
                        -
                      </button>
                      <span className="font-medium">{item.quantity}</span>
                      <button
                        onClick={() => handleIncrease(item)}
                        className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-green-500 hover:text-white transition"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Item Total Price */}
                  <p className="text-lg font-semibold text-gray-800 dark:text-gray-100">
                    Rs {item.price * (item.quantity || 0)}
                  </p>
                </div>
              ))}
            </div>

            {/* Cart Summary */}
            <div className="mt-8 flex flex-col md:flex-row items-center justify-between bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
              <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">
                Total: Rs {totalPrice}
              </h2>

              <button
                onClick={() => router.push("/checkout")}
                disabled={cartItems.length === 0}
                className={`mt-4 md:mt-0 px-6 py-3 rounded-full font-medium text-white transition ${
                  cartItems.length === 0
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-black dark:bg-amber-500 hover:bg-red-500 dark:hover:bg-amber-400 hover:text-black"
                }`}
              >
                Place Order
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
