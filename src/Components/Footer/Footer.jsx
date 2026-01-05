import React from "react";
import { NavLink } from "react-router";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#3c3c3c] text-white px-6 sm:px-10 md:px-16 py-12">
      {/* 4 Section Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* 1️⃣ Logo + About */}
        <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
          <div className="w-16 h-16 rounded-full border-2 border-yellow-400 flex items-center justify-center text-yellow-400 font-bold text-lg mb-4">
            KF
          </div>
          <h2 className="text-2xl font-bold text-yellow-400 mb-2">
            Kanis Fatema
          </h2>
          <p className="text-gray-300 text-sm leading-relaxed max-w-xs">
            Frontend Developer building accessible, performant, and visually
            engaging web applications that solve real problems.
          </p>
        </div>

        {/* 2️⃣ Quick Links */}
        <div className="flex flex-col items-center sm:items-start">
          <h3 className="text-xl font-semibold text-yellow-400 mb-4">
            Quick Links
          </h3>
          <NavLink
            to="/home"
            className="mb-2 hover:text-yellow-400 transition-colors duration-300"
          >
            Home
          </NavLink>
          <NavLink
            to="/projects"
            className="mb-2 hover:text-yellow-400 transition-colors duration-300"
          >
            Projects
          </NavLink>
          <NavLink
            to="/blogs"
            className="mb-2 hover:text-yellow-400 transition-colors duration-300"
          >
            Blogs
          </NavLink>
        </div>

        {/* 3️⃣ About / Contact */}
        <div className="flex flex-col items-center sm:items-start">
          <h3 className="text-xl font-semibold text-yellow-400 mb-4">
            Links
          </h3>
          <NavLink
            to="/about"
            className="mb-2 hover:text-yellow-400 transition-colors duration-300"
          >
            About
          </NavLink>
          <NavLink
            to="/contact"
            className="mb-2 hover:text-yellow-400 transition-colors duration-300"
          >
            Contact
          </NavLink>
        </div>

        {/* 4️⃣ Connect With Me */}
        <div className="flex flex-col items-center sm:items-start">
          <h3 className="text-xl font-semibold text-yellow-400 mb-4">
            Connect With Me
          </h3>
          <p className="mb-1 text-gray-300 text-sm">📍 Dhaka, Bangladesh</p>
          <p className="mb-4 text-gray-300 text-sm">
            📧 studentID@gai.edu.bd
          </p>

          {/* Social Icons */}
          <div className="flex gap-5">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <FaFacebookF className="text-2xl text-yellow-400 hover:text-blue-500 transition-transform duration-300 hover:scale-125" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter"
            >
              <FaTwitter className="text-2xl text-yellow-400 hover:text-sky-400 transition-transform duration-300 hover:scale-125" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <FaInstagram className="text-2xl text-yellow-400 hover:text-pink-500 transition-transform duration-300 hover:scale-125" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn className="text-2xl text-yellow-400 hover:text-blue-600 transition-transform duration-300 hover:scale-125" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="mt-10 border-t border-gray-700 pt-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} Kanis Fatema. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
