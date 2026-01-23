"use client";

import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/redux/store";
import { useRouter } from "next/navigation";
import { setCart } from "@/redux/slice";

export default function PaymentPage() {
  const cartItems = useSelector((state: RootState) => state.cart.cartItems);
  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * (item.quantity || 0),
    0,
  );

  const [payment, setPayment] = useState({
    cardNumber: "",
    expiry: "",
    cvv: "",
    name: "",
  });

  const router = useRouter();
  const dispatch = useDispatch();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPayment({ ...payment, [e.target.name]: e.target.value });
  };

  const isValid =
    payment.cardNumber &&
    payment.expiry &&
    payment.cvv &&
    payment.name &&
    cartItems.length > 0;

  const handlePayment = () => {
    if (!isValid) return;

    // Normally here you'd call a payment API
    console.log("Payment successful", { cartItems, subtotal, payment });

    // Clear the cart after successful payment
    dispatch(setCart([]));

    // Navigate to order success page
    router.push("/orderSuccess");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#a7f697] py-10">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md space-y-6">
        <h1 className="text-2xl font-bold text-gray-800 text-center">
          Payment Details
        </h1>

        {/* Card Number */}
        <div>
          <label className="text-sm font-medium text-gray-700">
            Card Number
          </label>
          <input
            type="text"
            name="cardNumber"
            value={payment.cardNumber}
            onChange={handleChange}
            placeholder="1234 5678 9012 3456"
            className="w-full mt-2 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
          />
        </div>

        {/* Expiry & CVV */}
        <div className="flex gap-4">
          <div className="flex-1">
            <label className="text-sm font-medium text-gray-700">Expiry</label>
            <input
              type="text"
              name="expiry"
              value={payment.expiry}
              onChange={handleChange}
              placeholder="MM/YY"
              className="w-full mt-2 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>
          <div className="flex-1">
            <label className="text-sm font-medium text-gray-700">CVV</label>
            <input
              type="text"
              name="cvv"
              value={payment.cvv}
              onChange={handleChange}
              placeholder="123"
              className="w-full mt-2 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>
        </div>

        {/* Cardholder Name */}
        <div>
          <label className="text-sm font-medium text-gray-700">
            Cardholder Name
          </label>
          <input
            type="text"
            name="name"
            value={payment.name}
            onChange={handleChange}
            placeholder="Your Name"
            className="w-full mt-2 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
          />
        </div>

        {/* Order Total */}
        <div className="flex justify-between font-semibold text-gray-800 text-lg mt-2">
          <span>Total</span>
          <span>Rs {subtotal}</span>
        </div>

        {/* Pay Button */}
        <button
          onClick={() => router.push("/orderSuccessful")}
          disabled={!isValid}
          className={`w-full py-3 rounded-full font-medium text-white transition ${
            isValid
              ? "bg-black hover:bg-gray-900"
              : "bg-gray-300 cursor-not-allowed"
          }`}
        >
          Pay Now
        </button>
      </div>
    </div>
  );
}
