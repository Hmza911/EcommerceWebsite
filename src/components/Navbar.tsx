"use client";

import React, { useState, useRef, useEffect } from "react";
import { User, LogOut, Heart } from "lucide-react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { signOut } from "firebase/auth";
import { auth } from "@/app/Firebase/config";
import CartIcon from "@/components/ui/cartIcon";
import { RootState } from "@/redux/store";
import useAddToWishlist from "@/app/wishlistpage/useAddToWishlist";
import { useTheme } from "next-themes";
import ThemeToggleButton from "./ThemeToggleButton";

export default function Navbar() {
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  // Cart
  const cartItems = useSelector((state: RootState) => state.cart.cartItems);
  const cartCount = cartItems.reduce(
    (total, item) => total + (item.quantity || 0),
    0,
  );

  // Wishlist (UID-aware)
  const { wishlistItems } = useAddToWishlist(); // <--- Use hook
  const wishlistCount = wishlistItems.length || 0;

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.push("/loginpage");
    } catch (error) {
      console.error("Error logging out:", error);
      alert("Failed to log out. Please try again.");
    }
  };

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <nav className="bg-white/80 backdrop-blur-xl border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <h1
            onClick={() => router.push("/")}
            className="text-xl font-bold tracking-wide cursor-pointer hover:opacity-80 transition"
          >
            Ecommerce
          </h1>
                <ThemeToggleButton />

          {/* Right Section */}
          <div className="flex items-center gap-4 relative">
            {/* Wishlist */}
            <div
              className="relative cursor-pointer"
              onClick={() => router.push("/wishlistpage")}
            >
              <Heart
                size={22}
                className={`transition ${
                  wishlistCount > 0
                    ? "text-red-500"
                    : "text-gray-700 hover:text-red-500"
                }`}
              />
              {wishlistCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[11px] font-semibold rounded-full w-5 h-5 flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </div>

            {/* Cart */}
            <div
              className="relative cursor-pointer"
              onClick={() => router.push("/cart")}
            >
              <CartIcon />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[11px] font-semibold w-5 h-5 flex items-center justify-center rounded-full">
                  {cartCount > 9 ? "9+" : cartCount}
                </span>
              )}
            </div>

            {/* User Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setDropdownOpen((prev) => !prev)}
                className="p-2 rounded-full hover:bg-gray-100 transition cursor-pointer"
              >
                <User size={22} className="text-gray-700" />
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-44 bg-white rounded-xl shadow-xl border border-gray-200 overflow-hidden z-50">
                  <button
                    onClick={() => router.push("/loginpage")}
                    className="w-full px-4 py-3 text-left text-sm hover:bg-gray-200 transition"
                  >
                    Login
                  </button>

                  <button
                    onClick={() => router.push("/signup")}
                    className="w-full px-4 py-3 text-left text-sm hover:bg-gray-200 transition"
                  >
                    Signup
                  </button>

                  <button
                    onClick={() => router.push("/profile")}
                    className="w-full px-4 py-3 text-left text-sm hover:bg-gray-200 transition"
                  >
                    Profile
                  </button>

                  <div className="border-t border-gray-400" />

                  <button
                    onClick={handleLogout}
                    className="w-full px-4 py-3 text-left text-sm text-red-600 hover:bg-red-50 transition flex items-center gap-2"
                  >
                    <LogOut size={16} />
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
