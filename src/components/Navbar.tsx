"use client";

import Link from "next/link";
import { User, List } from "lucide-react"; // import List icon
import React, { useState } from "react";
import CartIcon from "@/components/ui/cartIcon";
import { useRouter } from "next/navigation";
import Login from "./screens/loginpage";
import Signup from "./screens/signup-page";

import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";

export default function Navbar() {
  const router = useRouter();

  //  Get cart items from Redux
  const cartItems = useSelector((state: RootState) => state.cart.cartItems);

  //  Total quantity (real-world style)
  const cartCount = cartItems.reduce(
    (total, item) => total + (item.quantity || 0),
    0
  );

  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false); // mobile menu toggle

  return (
    <section>
      <nav className="fixed top-0 left-0 w-full h-16 z-50 bg-white/70 backdrop-blur-lg shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
          {/* Logo */}
          <h1 className="text-xl font-semibold tracking-wide text-black hover:opacity-80 cursor-pointer">
            Ecommerce
          </h1>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-700">
            <Link href="/" className="hover:text-black transition">
              Shirts
            </Link>
            <Link href="/about" className="hover:text-black transition">
              Shoes
            </Link>
            <Link href="/contact" className="hover:text-black transition">
              Caps
            </Link>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            {/* Mobile Menu Icon */}
            <button
              className="md:hidden p-2 rounded hover:bg-gray-100 transition"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <List size={24} className="text-black" />
            </button>

            {/* Login */}
            <button
              onClick={() => setShowLogin(true)}
              className="hidden  hover:text-black/60 transition hover:cursor-pointer"
            >
              Login
            </button>

            {/* Signup */}
            <button
              onClick={() => setShowSignup(true)}
              className="hidden px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800 transition cursor-pointer"
            >
              Signup
            </button>

            {/* Cart */}
            <button
              onClick={() => router.push("/cart")}
              className="relative p-2 rounded-full hover:bg-gray-100 hover:cursor-pointer transition"
            >
              <CartIcon />

              {/*  Badge */}
              {cartCount > 0 && (
                <span
                  key={cartCount} // triggers re-render for animation
                  className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-semibold w-5 h-5 flex items-center justify-center rounded-full transition-transform duration-200 ease-out scale-110"
                >
                  {cartCount > 9 ? "9+" : cartCount}
                </span>
              )}
            </button>

            {/* User */}
            <div className="p-2 rounded-full hover:bg-gray-100 transition cursor-pointer">
              <User size={22} />
            </div>
          </div>
        </div>

        {/* Mobile Menu Links */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white shadow-lg border-t border-gray-200">
            <ul className="flex flex-col p-4 gap-4 text-gray-700 text-sm font-medium">
              <li>
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-black transition"
                >
                  Shirts
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-black transition"
                >
                  Shoes
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-black transition"
                >
                  Caps
                </Link>
              </li>
            </ul>
          </div>
        )}
      </nav>

      {showLogin && <Login onClose={() => setShowLogin(false)} />}
      {showSignup && <Signup onClose={() => setShowSignup(false)} />}
    </section>
  );
}
