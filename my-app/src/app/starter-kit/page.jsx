"use client";
import React from "react";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";

const COLORS = {
  primary: "#0E2D1F",
  accent: "#B7FFCF",
  white: "#FFFFFF",
};

export default function StarterKitPage() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-between text-center"
      style={{ backgroundColor: COLORS.primary, color: COLORS.white }}
    >
      {/* Navbar */}
      <Navbar currentPage="/starter-kit" />

      {/* Coming Soon Section */}
      <main className="flex flex-col flex-1 items-center justify-center px-6 py-32">
        <h1
          className="text-4xl md:text-6xl font-extrabold mb-6"
          style={{ color: COLORS.accent }}
        >
          Starter Kit — Coming Soon 🚀
        </h1>
        <p className="text-lg md:text-xl text-gray-300 max-w-2xl mb-10">
          We’re putting the final touches on the ultimate content toolkit to
          help you plan, create, and grow faster.
        </p>

        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <button
            className="px-8 py-3 rounded-lg font-semibold transition shadow-lg"
            style={{ backgroundColor: COLORS.accent, color: COLORS.primary }}
          >
            Notify Me When It’s Live
          </button>
          <button
            onClick={() => (window.location.href = "/")}
            className="px-8 py-3 rounded-lg font-semibold border-2 transition hover:bg-white hover:text-gray-900"
            style={{ borderColor: COLORS.accent, color: COLORS.accent }}
          >
            Back to Home
          </button>
        </div>

        {/* Simple Animation */}
        <div className="mt-16 flex flex-col items-center">
          <div className="w-6 h-6 border-4 border-t-transparent rounded-full animate-spin" style={{ borderColor: COLORS.accent }}></div>
          <p className="text-sm text-gray-400 mt-4">We’re almost there…</p>
        </div>
      </main>

      {/* Footer */}
      <Footer/>
    </div>
  );
}
