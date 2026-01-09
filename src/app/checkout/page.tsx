"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";

export default function CheckoutPage() {
  const router = useRouter();
  const cartItems = useSelector((state: RootState) => state.cart.cartItems);

  const [form, setForm] = useState({
    email: "",
    address: "",
    phone: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * (item.quantity || 0),
    0
  );

  const isValid =
    form.email && form.address && form.phone && cartItems.length > 0;

  return (
    <div className="min-h-screen bg-[#a7f697] py-10">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Checkout Form */}
        <div className="md:col-span-2 bg-white p-6 rounded-xl shadow-lg space-y-6">
          <h1 className="text-2xl font-bold text-gray-800">Checkout</h1>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-700">Email</label>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full mt-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700">Shipping Address</label>
              <input
                name="address"
                value={form.address}
                onChange={handleChange}
                placeholder="Street, city, postal code"
                className="w-full mt-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700">Phone</label>
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="+92 3XX XXXXXXX"
                className="w-full mt-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>
          </div>

          <button
            onClick={() => router.push("/payment")}
            disabled={!isValid}
            className={`w-full py-3 rounded-full font-medium text-white transition ${
              isValid
                ? "bg-black hover:bg-gray-900"
                : "bg-gray-300 cursor-not-allowed"
            }`}
          >
            Place Order
          </button>
        </div>

        {/* Order Summary */}
        <div className="bg-white p-6 rounded-xl shadow-lg space-y-6">
          <h2 className="text-xl font-semibold text-gray-800">Order Summary</h2>

          {cartItems.length === 0 && (
            <p className="text-gray-500">Your cart is empty.</p>
          )}

          <div className="space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 p-3 border rounded-lg hover:shadow transition"
              >
                <div className="w-16 h-16 relative rounded overflow-hidden shrink-0">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="flex-1">
                  <p className="font-medium text-gray-800">{item.title}</p>
                  <p className="text-gray-500 text-sm">
                    {item.quantity} × Rs {item.price}
                  </p>
                </div>

                <p className="font-semibold text-gray-800">
                  Rs {item.price * (item.quantity || 0)}
                </p>
              </div>
            ))}
          </div>

          <div className="border-t pt-4 flex justify-between font-semibold text-gray-800 text-lg">
            <span>Total</span>
            <span>Rs {subtotal}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
