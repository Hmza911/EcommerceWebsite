"use client";

import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/redux/store";
import { useRouter } from "next/navigation";
import { clearCart } from "@/redux/slice";
import { useTranslation } from "react-i18next";
import "@/i18n";

export default function PaymentPage() {
  const { t, i18n } = useTranslation();
  const [lang, setLang] = useState<"en" | "ur">("en");

  // Read persisted language on the client only (avoid SSR localStorage access)
  useEffect(() => {
    const stored = typeof window !== "undefined"
      ? (window.localStorage.getItem("i18nextLng") as "en" | "ur" | null)
      : null;
    const nextLang: "en" | "ur" = stored === "ur" ? "ur" : "en";
    setLang(nextLang);
    i18n.changeLanguage(nextLang);
    document.documentElement.dir = nextLang === "ur" ? "rtl" : "ltr";
  }, [i18n]);

  ////toggle function
  const toogleLanguage = () => {
    const newLang = i18n.language === "en" ? "ur" : "en";
    i18n.changeLanguage(newLang);
    setLang(newLang);
    window.localStorage.setItem("i18nextLng", newLang);
    //for the alignment of the urdu language
    document.documentElement.dir = newLang === "ur" ? "rtl" : "ltr";
  };
  const cartItems = useSelector((state: RootState) => state.cart.cartItems);
  const currentUser = useSelector((state: RootState) => state.auth.user);

  // Filter cart items to only show current user's items
  const userCartItems = cartItems.filter(
    (item) => item.uid === currentUser?.uid,
  );

  const subtotal = userCartItems.reduce(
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
    userCartItems.length > 0;

  const handlePayment = () => {
    if (!isValid) return;

    // Normally payment API here
    console.log("Payment successful", {
      cartItems: userCartItems,
      subtotal,
      payment,
    });

    // Clear the cart after successful payment
    dispatch(clearCart());
    // Clear this user's cart from localStorage
    if (currentUser?.uid) {
      window.localStorage.removeItem(`cart_${currentUser.uid}`);
    }
    console.log("Cart cleared after payment");

    // Navigate to order success page
    router.push("/orderSuccessful");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#a7f697] py-10">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md space-y-6">
        <h1 className="text-2xl font-bold text-gray-800 text-center">
          {t("title")}
        </h1>

        {/* toggle button for language eng urdu */}
        <div className="flex items-center justify-center mt-4">
          <span className="mr-3 font-medium">
            {lang === "en" ? "English" : "اردو"}
          </span>

          <div
            onClick={toogleLanguage}
            className="relative w-14 h-7 bg-gray-300 rounded-full cursor-pointer transition-colors duration-300"
          >
            {/* The sliding ball */}
            <div
              className={`absolute top-0.5 left-0.5 w-6 h-6 bg-white rounded-full shadow-md transform transition-transform duration-300 
        ${lang === "ur" ? "translate-x-7" : "translate-x-0"}
      `}
            />
          </div>
        </div>

        {/* Card Number */}
        <div>
          <label className="text-sm font-medium text-gray-700">
            {t("cardNumber")}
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
            <label className="text-sm font-medium text-gray-700">
              {t("expiry")}
            </label>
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
            <label className="text-sm font-medium text-gray-700">
              {t("cvv")}
            </label>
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
            {t("cardholderName")}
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
          <span>{t("total")}</span>
          <span>Rs {subtotal}</span>
        </div>

        {/* Pay Button */}
        <button
          onClick={handlePayment}
          disabled={!isValid}
          className={`w-full py-3 rounded-full font-medium text-white transition ${
            isValid
              ? "bg-black hover:bg-gray-900"
              : "bg-gray-300 cursor-not-allowed"
          }`}
        >
          {t("payNow")}
        </button>
      </div>
    </div>
  );
}
