"use client";
import React, { useState } from "react";
import Link from "next/link"; // ✅ added for routing
import Navbar from "../ui/Navbar";
import Footer from "../ui/Footer";

const COLORS = {
  primary: "#0E2D1F", // Deep Green (background)
  accent: "#B7FFCF",  // Light pastel green for highlights
  white: "#FFFFFF",
};

export default function HomePage() {
  const [playVideo, setPlayVideo] = useState(false);

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: COLORS.primary, color: COLORS.white }}>
      {/* Navbar */}
      <Navbar currentPage="/" />

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-28 px-6 md:px-12">
        <h1
          className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight"
          style={{ color: COLORS.accent }}
        >
          Turn Your Content Into <br className="hidden md:block" />
          Influence, Leads & Income
        </h1>
        <p className="text-lg md:text-xl text-gray-200 max-w-2xl mb-10">
          Helping entrepreneurs build personal brands that attract clients — not chase them.
        </p>

        <div className="flex flex-col md:flex-row gap-4">
          <button
            className="px-8 py-3 rounded-lg font-semibold transition shadow-lg"
            style={{ backgroundColor: COLORS.accent, color: COLORS.primary }}
          >
            Get the Free Blueprint
          </button>
          <button
            className="px-8 py-3 rounded-lg font-semibold border-2 transition hover:bg-white hover:text-gray-900"
            style={{ borderColor: COLORS.accent, color: COLORS.accent }}
          >
            Join the Collective
          </button>
        </div>
      </section>

      {/* 🎥 Video Section */}
      <section className="py-24 px-6 md:px-16 flex flex-col md:flex-row items-center gap-10 bg-white/5 backdrop-blur-sm">
        <div className="w-full md:w-1/2 relative rounded-xl overflow-hidden">
          {!playVideo ? (
            <div
              className="relative cursor-pointer"
              onClick={() => setPlayVideo(true)}
            >
              <img
                src="https://img.youtube.com/vi/ScMzIvxBSi4/maxresdefault.jpg"
                alt="Overview"
                className="w-full h-[315px] md:h-[400px] object-cover opacity-90"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/50 hover:bg-black/70 transition">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill={COLORS.accent}
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="none"
                  className="w-20 h-20"
                >
                  <path d="M5.25 5.25v13.5l13.5-6.75-13.5-6.75z" />
                </svg>
              </div>
            </div>
          ) : (
            <iframe
              className="w-full h-[315px] md:h-[400px]"
              src="https://www.youtube.com/embed/ScMzIvxBSi4?autoplay=1&mute=1"
              title="Overview Video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          )}
        </div>

        <div className="w-full md:w-1/2 text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            Build Authority and Grow Your Brand
          </h2>
          <p className="text-lg text-gray-300 mb-6">
            See how creators and entrepreneurs use Contentinfluence to attract clients and grow faster.
          </p>
          <button
            onClick={() => setPlayVideo(true)}
            className="px-8 py-3 rounded-lg font-semibold transition shadow-lg"
            style={{ backgroundColor: COLORS.accent, color: COLORS.primary }}
          >
            Watch the Full Case Study
          </button>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 px-6 md:px-16 text-center border-t border-white/10">
        <h2
          className="text-3xl md:text-4xl font-bold mb-6"
          style={{ color: COLORS.accent }}
        >
          Our Mission
        </h2>
        <p className="text-lg text-gray-200 max-w-3xl mx-auto leading-relaxed">
          At <strong>Contentinfluence</strong>, we help entrepreneurs transform their content into influence, leads, and income. From video editor to brand coach, we teach others how to turn consistent content into consistent clients.
        </p>
      </section>

      {/* Offer Section */}
      <section className="py-24 px-6 md:px-16 text-center bg-white/5 backdrop-blur-sm">
        <h2
          className="text-3xl md:text-4xl font-bold mb-12"
          style={{ color: COLORS.accent }}
        >
          Choose Your Path to Growth
        </h2>

        <div className="grid gap-8 md:grid-cols-3 max-w-6xl mx-auto">
          {[
            {
              title: "1-on-1 Coaching",
              desc: "The Accelerator — a 12-week mentorship to build your brand and attract clients effortlessly.",
              btn: "Apply Now",
              href: "#",
            },
            {
              title: "The Collective",
              desc: "Join a thriving community of creators growing their brands together through live sessions and resources.",
              btn: "Join Now",
              href: "#",
            },
            {
              title: "Starter Kit",
              desc: "Grab ready-to-use templates, calendars, and content hooks to streamline your strategy.",
              btn: "Get the Kit",
              href: "/starter-kit", // ✅ route added here
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-8 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition"
            >
              <h3 className="text-2xl font-bold mb-3 text-white">
                {item.title}
              </h3>
              <p className="text-gray-300 mb-6">{item.desc}</p>

              <Link href={item.href}>
                <button
                  className="px-6 py-2 rounded-lg font-medium border-2 transition hover:bg-white hover:text-gray-900"
                  style={{ borderColor: COLORS.accent, color: COLORS.accent }}
                >
                  {item.btn}
                </button>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 md:px-16 text-center border-t border-white/10">
        <h2 className="text-3xl md:text-4xl font-bold mb-10" style={{ color: COLORS.accent }}>
          What Others Say
        </h2>
        <div className="grid gap-6 md:grid-cols-3 max-w-6xl mx-auto">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="p-6 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition"
            >
              <p className="italic text-gray-300 mb-4">
                “This program changed how I approach content — I now attract leads consistently!”
              </p>
              <p className="font-semibold text-accent" style={{ color: COLORS.accent }}>
                — Client {i}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 text-center border-t border-white/10">
        <h2 className="text-3xl md:text-4xl font-bold mb-6" style={{ color: COLORS.accent }}>
          Ready to Build a Brand That Brings Clients to You?
        </h2>
        <div className="flex flex-col md:flex-row justify-center gap-4">
          <button
            className="px-8 py-3 rounded-lg font-semibold transition"
            style={{ backgroundColor: COLORS.accent, color: COLORS.primary }}
          >
            Apply for Coaching
          </button>
          <button
            className="px-8 py-3 rounded-lg font-semibold border-2 transition hover:bg-white hover:text-gray-900"
            style={{ borderColor: COLORS.accent, color: COLORS.accent }}
          >
            Join the Community
          </button>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
