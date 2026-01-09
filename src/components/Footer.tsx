"use client";
import React from "react";

import {
  SiGmail,
  SiLinkedin,
  SiYoutube,
  SiWhatsapp,
  SiFacebook,
  SiInstagram,
  SiTiktok,
  SiThreads,
} from "react-icons/si";

export default function Footer() {
  return (
    <footer className="bg-black text-white py-6">
      <div className="flex justify-center space-x-4">
        <a href="mailto:calmehmza@gmail.com" target="_blank">
          <SiGmail className="w-6 h-6 hover:text-red-500" />
        </a>
        <a
          href="https://www.linkedin.com/in/hamza-basharat-a90231250/"
          target="_blank"
        >
          <SiLinkedin className="w-6 h-6 hover:text-blue-500" />
        </a>
        <a href="https://www.youtube.com/@yourchannel" target="_blank">
          <SiYoutube className="w-6 h-6 hover:text-red-600" />
        </a>
        <a href="https://wa.me/03255372273" target="_blank">
          <SiWhatsapp className="w-6 h-6 hover:text-green-500" />
        </a>
        <a href="https://www.facebook.com/yourpage" target="_blank">
          <SiFacebook className="w-6 h-6 hover:text-blue-600" />
        </a>
        <a href="https://www.instagram.com/hmza9_11" target="_blank">
          <SiInstagram className="w-6 h-6 hover:text-pink-500" />
        </a>
        <a href="https://www.tiktok.com/@yourprofile" target="_blank">
          <SiTiktok className="w-6 h-6 hover:text-blue-300" />
        </a>
        <a href="https://www.threads.net/@hmza9_11" target="_blank">
          <SiThreads className="w-6 h-6 hover:text-blue-100" />
        </a>
      </div>

      <div className="flex justify-center items-center mt-10">
        <input
          type="email"
          placeholder="Subscribe to our newsletter"
          className="px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-black/50 focus:border-grey-500 transition"
        />
        <button className="ml-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-red-500 transition">
          Subscribe
        </button> 
      </div>
      <div className="container mx-auto text-center mt-10">
        <p>Copyright &copy; 2026 Hamza Basharat</p>
      </div>
    </footer>
  );
}
