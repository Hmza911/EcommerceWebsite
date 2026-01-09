"use client";

import Image from "next/image";
import { useSelector, useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import { Product } from "@/app/types/product";
import api from "@/lib/axios";
import { useEffect } from "react";
import { decreaseQuantity, increaseQuantity, setCart } from "@/redux/slice";
import toast from "react-hot-toast";

type RootState = {
  cart: {
    cartItems: Product[];
  };
};

export default function CartPage() {
  const router = useRouter();
  const dispatch = useDispatch();
  const cartItems = useSelector((state: RootState) => state.cart.cartItems);

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * (item.quantity || 0),
    0
  );

  //incerase and decrease helper functions
  const handleIncrease = (item: Product) => {
    dispatch(increaseQuantity(item.id));
    toast.success("Quantity increased ➕");
  };

  const handleDecrease = (item: Product) => {
    if (item.quantity === 1) {
      dispatch(decreaseQuantity(item.id));
      toast.error("Item removed from cart 🗑️");
    } else {
      dispatch(decreaseQuantity(item.id));
      toast("Quantity decreased ➖", {
        icon: "➖",
      });
    }
  };

  useEffect(() => {
    const fetchCartItems = async () => {
      try {
        const res = await api.get("/cart");
        dispatch(setCart(res.data));
      } catch (error) {
        console.error("Failed to fetch cart items:", error);
      }
    };
    fetchCartItems();
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-[#a7f697] py-10">
      <div className="max-w-5xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8 text-center text-gray-800">
          Your Shopping Cart
        </h1>

        {cartItems.length === 0 ? (
          <p className="text-center text-gray-500 text-lg mt-10">
            Your cart is empty 😔
          </p>
        ) : (
          <>
            <div className="space-y-6">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-4 p-4 bg-white rounded-xl shadow hover:shadow-lg transition-shadow duration-200"
                >
                  <div className="w-24 h-24 relative rounded-lg overflow-hidden shrink-0">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="flex-1">
                    <h2 className="text-lg font-semibold text-gray-800">
                      {item.title}
                    </h2>
                    <p className="text-gray-500 mt-1">Rs {item.price}</p>

                    <div className="flex items-center gap-3 mt-3">
                      <button
                        onClick={() => handleDecrease(item)}
                        className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-200 text-gray-700 hover:bg-red-500 hover:text-white transition"
                      >
                        -
                      </button>

                      <span className="font-medium">{item.quantity}</span>

                      <button
                        onClick={() => handleIncrease(item)}
                        className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-200 text-gray-700 hover:bg-red-500 hover:text-white transition"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <p className="text-lg font-semibold text-gray-800">
                    Rs {item.price * (item.quantity || 0)}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col md:flex-row items-center justify-between bg-white p-6 rounded-xl shadow">
              <h2 className="text-xl font-bold text-gray-800">
                Total: Rs {totalPrice}
              </h2>

              <button
                onClick={() => router.push("/checkout")}
                disabled={cartItems.length === 0}
                className={`mt-4 md:mt-0 px-6 py-3 rounded-full font-medium text-white transition ${
                  cartItems.length === 0
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-black hover:bg-red-500 hover:text-black"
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
