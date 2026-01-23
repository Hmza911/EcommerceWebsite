"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { auth } from "@/app/Firebase/config";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import Image from "next/image";

export default function SignupPage() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const router = useRouter();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      await createUserWithEmailAndPassword(auth, email, password);
      router.push("/");
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "An error occurred";
      alert(message);
    }
  };

  const handleGoogleSignup = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      router.push("/");
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "An error occurred";
      alert(message);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Image */}
      <div className="hidden md:flex w-1/2 relative">
        <Image
          src="/logo_ecommerce.jpg"
          alt="E-commerce banner"
          fill
          className="object-cover"
        />
      </div>

      {/* Right Form */}
      <div className="flex flex-1 items-center justify-center p-8">
        <div className="max-w-md w-full bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg">
          <h2 className="text-3xl font-bold text-center mb-6">
            Create New Account
          </h2>

          <form onSubmit={handleSignup} className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="First Name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              required
              className="input"
            />

            <input
              type="text"
              placeholder="Last Name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              required
              className="input"
            />

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="input"
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="input"
            />

            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              className="input"
            />

            <button className="bg-yellow-500 py-3 rounded font-bold">
              Sign Up
            </button>
          </form>

          <div className="flex items-center my-6">
            <hr className="flex-1" />
            <span className="px-2">or</span>
            <hr className="flex-1" />
          </div>

          <button
            onClick={handleGoogleSignup}
            className="flex items-center justify-center border py-3 rounded"
          >
            <Image src="/google.jpg" alt="Google" width={24} height={24} />
            <span className="ml-2">Continue with Google</span>
          </button>

          <p className="mt-6 text-center text-sm">
            Already have an account?{" "}
            <a href="/loginpage" className="text-yellow-500">
              Sign In
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
