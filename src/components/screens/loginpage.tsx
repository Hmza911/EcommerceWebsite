"use client";

import toast from "react-hot-toast";

export default function Login({ onClose }: { onClose: () => void }) {

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    const toastId = toast.loading("Signing in...");

    setTimeout(() => {
      toast.success("Welcome back!", { id: toastId });
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md relative animate-fadeIn">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-black transition"
        >
          ✕
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold text-gray-900">Welcome Back</h2>
          <p className="text-gray-500 mt-2">
            Login to continue to your account
          </p>
        </div>

        {/* Form */}
        <form className="space-y-4" onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email Address"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black/50"
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black/50"
            required
          />

          <div className="flex justify-end text-sm">
            <a href="#" className="text-gray-500 hover:text-black transition">
              Forgot Password?
            </a>
          </div>

          <button
            type="submit"
            className="w-full bg-black text-white py-3 rounded-lg font-medium hover:bg-black/80 transition"
          >
            Sign In
          </button>
        </form>

        <div className="flex items-center my-6">
          <div className="flex-1 h-px bg-gray-300" />
          <span className="px-3 text-sm text-gray-400">or continue with</span>
          <div className="flex-1 h-px bg-gray-300" />
        </div>

        <div className="flex gap-4">
          <button className="flex-1 border py-2 rounded-lg hover:bg-gray-50">
            Google
          </button>
          <button className="flex-1 border py-2 rounded-lg hover:bg-gray-50">
            Facebook
          </button>
        </div>

        <p className="text-center text-sm text-gray-500 mt-6">
          Not a member?{" "}
          <span className="text-black font-medium hover:underline cursor-pointer">
            Sign up
          </span>
        </p>
      </div>
    </div>
  );
}
