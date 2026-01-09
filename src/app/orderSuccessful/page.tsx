"use client";

import { useRouter } from "next/navigation";
import { CheckCircle } from "lucide-react";

export default function OrderSuccessPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#a7f697] px-4">
      <div className="bg-white p-10 rounded-2xl shadow-xl text-center max-w-md w-full space-y-6">
        {/* Success Icon */}
        <CheckCircle className="mx-auto text-green-500" size={64} />

        {/* Title */}
        <h1 className="text-3xl font-bold text-gray-800">Thank You!</h1>

        {/* Message */}
        <p className="text-gray-600 text-lg">
          Your order has been placed successfully. We are processing it and you will receive a confirmation soon.
        </p>

        {/* Back to Home Button */}
        <button
          onClick={() => router.push("/")}
          className="mt-4 w-full py-3 px-6 rounded-full bg-black text-white font-medium hover:bg-gray-900 transition"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}
