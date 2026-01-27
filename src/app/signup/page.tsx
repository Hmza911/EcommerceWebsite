"use client";
///all the imports
import { useState } from "react";
import { useRouter } from "next/navigation";
import { auth } from "@/app/Firebase/config";
import { db } from "@/app/Firebase/config";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import Image from "next/image";
//for the user data bsed on uid
import { doc, setDoc } from "firebase/firestore";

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
    //for the signup by putting details
    try {
      //create user in firebase
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password,
      );
      console.log("Firebase Auth signup successful!", userCredential.user.uid);

      const user = userCredential.user;
      // Get the user's UID from logged-in user
      const uid = user.uid;

      //user collestion will be created by this
      await setDoc(doc(db, "users", user.uid), {
        email: user.email,
        createdAt: new Date(),
      });

      // Create a sub-collection profile ad user info
      await setDoc(doc(db, "users", uid, "profile", "info"), {
        firstName,
        lastName,
      });

      //redirect it to the main page
      router.push("/");
    } catch (error) {
      console.log("Signup failed:", error);

      const message =
        error instanceof Error ? error.message : "An error occurred";
      alert(message);
    }
  };
  //for the google signup
  const handleGoogleSignup = async () => {
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      //checks user already exsists  or  not
      const userDocRef = doc(db, "users", user.uid);
      await setDoc(
        userDocRef,
        {
          email: user.email,
          createdAt: new Date(),
        },
        { merge: true }, // Merge with existing data don't overwrite
      );
      //for the profile subcollectin
      await setDoc(
        doc(db, "users", user.uid, "profile", "info"),
        {
          firstName: user.displayName?.split(" ")[0] || "",
          lastName: user.displayName?.split(" ")[1] || "",
        },
        { merge: true }, // Merge with existing data don't overwrite
      );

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
              className="border border-gray-300 dark:border-gray-700 p-3 rounded focus:outline-none focus:ring-2 focus:ring-yellow-500 dark:bg-gray-700 dark:text-white "
            />

            <input
              type="text"
              placeholder="Last Name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              required
                           className="border border-gray-300 dark:border-gray-700 p-3 rounded focus:outline-none focus:ring-2 focus:ring-yellow-500 dark:bg-gray-700 dark:text-white "

            />

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
                            className="border border-gray-300 dark:border-gray-700 p-3 rounded focus:outline-none focus:ring-2 focus:ring-yellow-500 dark:bg-gray-700 dark:text-white "

            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="border border-gray-300 dark:border-gray-700 p-3 rounded focus:outline-none focus:ring-2 focus:ring-yellow-500 dark:bg-gray-700 dark:text-white"
            />

            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              className="border border-gray-300 dark:border-gray-700 p-3 rounded focus:outline-none focus:ring-2 focus:ring-yellow-500 dark:bg-gray-700 dark:text-white"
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
            className="flex items-center justify-center gap-3 w-full max-w-md mx-auto py-3 px-4 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-1"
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
