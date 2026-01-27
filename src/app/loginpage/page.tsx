"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { auth } from "@/app/Firebase/config";
import Image from "next/image";
//firebase authentication imports
import {
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  //for the login
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password,
      );

      //  Get the logged-in user
      const user = userCredential.user;
      console.log("Logged in user UID:", user.uid); // unique ID
      console.log("Logged in user email:", user.email);

      router.push("/"); // redirect
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "An error occurred";
      alert(message);
    }
  };
  //for google login
  const handleGoogleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);

      //  Get logged-in Google user
      const user = result.user;
      console.log("Logged in with Google UID:", user.uid);
      console.log("Logged in with Google Email:", user.email);

      router.push("/");
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "An error occurred";
      alert(message);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side Image / Branding */}
      <div className="hidden md:flex w-1/2 bg-gray-100 dark:bg-gray-900 items-center justify-center relative">
        <Image
          src="/logo_ecommerce.jpg"
          alt="E-commerce banner"
          fill
          className="object-cover"
        />
      </div>

      {/* Right Side Login Form */}
      <div className="flex flex-1 items-center justify-center p-8">
        <div className="max-w-md w-full bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg">
          <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-6 text-center">
            Login to Your Account
          </h2>

          {/* Email/Password Form */}
          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="border border-gray-300 dark:border-gray-700 p-3 rounded focus:outline-none focus:ring-2 focus:ring-yellow-500 dark:bg-gray-700 dark:text-white"
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="border border-gray-300 dark:border-gray-700 p-3 rounded focus:outline-none focus:ring-2 focus:ring-yellow-500 dark:bg-gray-700 dark:text-white"
            />
            <button
              type="submit"
              className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-3 rounded transition-colors"
            >
              Login
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center my-6">
            <hr className="flex-1 border-gray-300 dark:border-gray-600" />
            <span className="px-2 text-gray-500 dark:text-gray-400">or</span>
            <hr className="flex-1 border-gray-300 dark:border-gray-600" />
          </div>

          {/* Google Login */}
          <button
            onClick={handleGoogleLogin}
            className="flex items-center justify-center gap-3 w-full max-w-md mx-auto py-3 px-4 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-1"
          >
            <div className="w-6 h-6 relative">
              <Image
                src="/google.jpg"
                alt="Google"
                fill
                className="object-contain"
              />
            </div>
            <span className="text-gray-800 dark:text-gray-100 font-semibold">
              Continue with Google
            </span>
          </button>

          {/* Signup Link */}
          <p className="mt-6 text-center text-gray-500 dark:text-gray-400">
            Don’t have an account?{" "}
            <a href="/signup" className="text-yellow-500 hover:underline">
              Sign up
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
