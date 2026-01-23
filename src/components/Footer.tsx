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
    <footer className="bg-gradient-to-b from-black to-gray-900 text-white">
      {/* Social Icons */}
      <div className="max-w-6xl mx-auto px-6 pt-10">
        <div className="flex justify-center flex-wrap gap-6">
          {[
            {
              icon: SiGmail,
              link: "mailto:calmehmza@gmail.com",
              color: "hover:text-red-500",
            },
            {
              icon: SiLinkedin,
              link: "https://www.linkedin.com/in/hamza-basharat-a90231250/",
              color: "hover:text-blue-500",
            },
            {
              icon: SiYoutube,
              link: "https://www.youtube.com/@yourchannel",
              color: "hover:text-red-600",
            },
            {
              icon: SiWhatsapp,
              link: "https://wa.me/03255372273",
              color: "hover:text-green-500",
            },
            {
              icon: SiFacebook,
              link: "https://www.facebook.com/yourpage",
              color: "hover:text-blue-600",
            },
            {
              icon: SiInstagram,
              link: "https://www.instagram.com/hmza9_11",
              color: "hover:text-pink-500",
            },
            {
              icon: SiTiktok,
              link: "https://www.tiktok.com/@yourprofile",
              color: "hover:text-cyan-400",
            },
            {
              icon: SiThreads,
              link: "https://www.threads.net/@hmza9_11",
              color: "hover:text-gray-300",
            },
          ].map(({ icon: Icon, link, color }, index) => (
            <a
              key={index}
              href={link}
              target="_blank"
              className={`text-gray-400 transition-all duration-300 transform hover:scale-110 ${color}`}
            >
              <Icon className="w-6 h-6" />
            </a>
          ))}
        </div>

        {/* Newsletter */}
        <div className="mt-12 text-center">
          <h3 className="text-lg font-semibold mb-2">
            Subscribe to our Newsletter
          </h3>
          <p className="text-sm text-gray-400 mb-6">
            Get updates, articles, and resources directly in your inbox.
          </p>

          <div className="flex justify-center items-center flex-wrap gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-72 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-500 transition"
            />
            <button className="px-6 py-2 bg-white text-black rounded-lg text-sm font-medium hover:bg-gray-200 transition">
              Subscribe
            </button>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-12 border-t border-gray-800"></div>

        {/* Copyright */}
        <div className="text-center py-6 text-sm text-gray-500">
          © 2026 <span className="text-gray-300">Hamza Basharat</span>. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}
