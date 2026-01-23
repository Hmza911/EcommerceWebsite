"use client ";

import { useRouter } from "next/navigation";

export default function NotFound() {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center justify-center h-100vh text-center p-2rem">
      <h1 style={{ fontSize: "4rem", marginBottom: "1rem" }}>404</h1>
      <p style={{ fontSize: "1.5rem", marginBottom: "2rem" }}>
        Oops! Page not found.
      </p>
      <button
        className=" p-1rem font-1rem cursor-pointer"
        onClick={() => router.push("/")}
      >
        Go Home
      </button>
    </div>
  );
}
