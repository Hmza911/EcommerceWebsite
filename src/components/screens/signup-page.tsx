"use client";

import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast"; 

export default function Signup({ onClose }: { onClose: () => void }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    setLoading(true);
    const toastId = toast.loading("Signing up...");

    try {
      const res = await axios.get(
        `http://localhost:3000/users?email=${email}`
      );

      if (res.data.length > 0) {
        toast.error("Email already exists", { id: toastId });
        return;
      }

      await axios.post("http://localhost:3000/users", {
        fullName,
        email,
        password,
      });

      toast.success("Signup successful! Please login.");
      onClose();
    } catch (error) {
      toast.error("Signup failed. Try again.", { id: toastId });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md relative animate-fadeIn">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-black transition hover:scale-110 hover:cursor-pointer"
        >
          ✕
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold text-gray-900">
            Create an Account
          </h2>
          <p className="text-gray-500 mt-2">
            Join us and get started today
          </p>
        </div>

        {/* Form */}
        <form className="space-y-4" onSubmit={handleSignup}>
        
          <input
            type="text"
            placeholder="Full Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black/50"
            required
          />

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black/50"
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black/50"
            required
          />

          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black/50"
            required
          />

          {/* Signup Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full bg-black text-white py-3 rounded-lg font-medium transition hover:cursor-pointer ${
              loading ? "opacity-50 cursor-not-allowed" : "hover:bg-black/80"
            }`}
          >
            {loading ? "Signing Up..." : "Sign Up"}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center my-6">
          <div className="flex-1 h-px bg-gray-300" />
          <span className="px-3 text-sm text-gray-400">or sign up with</span>
          <div className="flex-1 h-px bg-gray-300" />
        </div>

        {/* Social Signup */}
        <div className="flex gap-4">
          <button className="flex-1 border border-gray-300 py-2 rounded-lg hover:bg-gray-50 transition">
            Google
          </button>
          <button className="flex-1 border border-gray-300 py-2 rounded-lg hover:bg-gray-50 transition">
            Facebook
          </button>
        </div>

        {/* Login Link */}
        <p className="text-center text-sm text-gray-500 mt-6">
          Already have an account?{" "}
          <span className="text-black font-medium hover:underline cursor-pointer">
            Login
          </span>
        </p>
      </div>
    </div>
  );
}
