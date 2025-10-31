"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation"; // ✅ Import Next.js router

const COLORS = {
  primary: "#2E4034", // Dark Olive Green
  accent: "#B7FFCF",  // Light Pastel Green
  white: "#FFFFFF",
};

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Starter Kit", path: "/starter-kit" },
  { name: "1-on-1 Coaching", path: "/coaching" },
  { name: "Community", path: "/community" },
];

const Navbar = ({ currentPage }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showNav, setShowNav] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const router = useRouter(); // ✅ initialize router

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleLinkClick = (path) => {
    router.push(path); // ✅ Navigate to route
    setIsOpen(false);
  };

  // Hide navbar on scroll down, show on scroll up
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > lastScrollY && window.scrollY > 100) {
        setShowNav(false);
      } else {
        setShowNav(true);
      }
      setLastScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const getDesktopLinkClasses = (path) => {
    const isActive = currentPage === path;
    return `text-lg font-medium rounded-lg transition-all px-3 py-2 focus:ring-2 focus:ring-offset-2 ${
      isActive
        ? "font-bold"
        : "text-gray-600 hover:text-black hover:bg-gray-100"
    }`;
  };

  const getMobileLinkClasses = (path) => {
    const isActive = currentPage === path;
    return `block w-full text-left px-4 py-3 rounded-lg text-base font-medium transition-colors ${
      isActive
        ? "font-bold bg-gray-50"
        : "text-gray-700 hover:bg-gray-100"
    }`;
  };

  return (
    <>
      {/* BACKDROP when menu is open */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        ></div>
      )}

      {/* NAVBAR */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 border-b shadow-sm backdrop-blur-md transition-transform duration-500 ${
          showNav ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
        }`}
        style={{
          backgroundColor: COLORS.white,
          borderColor: COLORS.accent,
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Brand Logo */}
            <button
              onClick={() => handleLinkClick("/")}
              className="text-3xl font-extrabold tracking-tight hover:opacity-80 transition focus:outline-none"
              style={{ color: COLORS.primary }}
            >
              Contentinfluence
            </button>

            {/* Desktop Nav */}
            <div className="hidden md:flex space-x-4 items-center">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => handleLinkClick(link.path)}
                  className={getDesktopLinkClasses(link.path)}
                  style={
                    currentPage === link.path
                      ? { color: COLORS.primary, backgroundColor: COLORS.accent }
                      : {}
                  }
                >
                  {link.name}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMenu}
              aria-label="Toggle menu"
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition"
              style={{ color: COLORS.primary }}
            >
              {isOpen ? (
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* SLIDE-IN SIDEBAR MENU */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-white shadow-2xl transform transition-transform duration-300 ease-in-out z-50 md:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        style={{ borderLeft: `2px solid ${COLORS.accent}` }}
      >
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-xl font-bold" style={{ color: COLORS.primary }}>
            Menu
          </h2>
          <button
            onClick={toggleMenu}
            className="p-2 rounded-lg hover:bg-gray-100 transition"
          >
            <svg
              className="h-6 w-6 text-gray-700"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div className="flex flex-col p-4 space-y-2">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleLinkClick(link.path)}
              className={getMobileLinkClasses(link.path)}
              style={
                currentPage === link.path
                  ? { color: COLORS.primary, backgroundColor: COLORS.accent }
                  : {}
              }
            >
              {link.name}
            </button>
          ))}
        </div>
      </div>
    </>
  );
};

export default Navbar;
