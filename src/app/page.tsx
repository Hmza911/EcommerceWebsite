"use client ";

import Navbar from "@/components/Navbar";

import ProductPage from "./product/[id]/page";
import Footer from "@/components/Footer";
export default function Home() {
  return (
    <section>
      <Navbar />

      <ProductPage />

      <Footer />
    </section>
  );
}
