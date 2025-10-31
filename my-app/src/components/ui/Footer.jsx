"use client";
import React from "react";

const Footer = () => {
  return (
    <footer className="py-10 text-center text-gray-600 text-sm border-t">
      <p>© {new Date().getFullYear()} Contentinfluence. All rights reserved.</p>
      <div className="flex justify-center gap-6 mt-3">
        <a href="#" className="hover:text-gray-900">
          Twitter
        </a>
        <a href="#" className="hover:text-gray-900">
          Instagram
        </a>
        <a href="#" className="hover:text-gray-900">
          LinkedIn
        </a>
      </div>
    </footer>
  );
};

export default Footer;
