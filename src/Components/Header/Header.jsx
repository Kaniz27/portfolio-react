import React, { useState } from "react";
import { NavLink } from "react-router"; 
import { FaGear, FaBars, FaCode } from "react-icons/fa6";
import { FaTimes } from "react-icons/fa"; // ✅ ঠিক import এখানে

const Header = () => {
  const [active, setActive] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSettings = () => setActive(!active);
  const handleMenu = () => setMenuOpen(!menuOpen);

  return (
    <header className="bg-[#3c3c3c] text-yellow-400 shadow-md sticky top-0 z-50">
      <div className="flex justify-between items-center px-6 py-4 max-w-7xl mx-auto">
        {/* Left: Logo */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 flex items-center justify-center rounded-full bg-yellow-400 text-black text-2xl shadow-md hover:scale-105 transition-transform">
            
            KF
          </div>
          <h1 className="text-xl font-bold">Kanis Fatema</h1>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-4">
          {["Home", "About", "Projects", "Contact", "Blogs"].map((item) => (
            <NavLink
              key={item}
              to={`/${item.toLowerCase()}`}
              className={({ isActive }) =>
                `px-3 py-1 rounded-md border border-yellow-400 transition ${
                  isActive
                    ? "bg-yellow-400 text-black"
                    : "hover:bg-yellow-400 hover:text-black"
                }`
              }
            >
              {item}
            </NavLink>
          ))}

          {/* Settings */}
          <button
            onClick={handleSettings}
            className={`p-2 rounded-full border border-yellow-400 transition ${
              active
                ? "bg-yellow-400 text-black"
                : "hover:bg-yellow-400 hover:text-black"
            }`}
          >
            <FaGear size={18} />
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={handleMenu}
          className="md:hidden text-yellow-400 hover:text-yellow-300"
        >
          {menuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden flex flex-col items-center bg-[#2c2c2c] py-4 gap-3 border-t border-yellow-400">
          {["Home", "About", "Projects", "Contact", "Blogs"].map((item) => (
            <NavLink
              key={item}
              to={`/${item.toLowerCase()}`}
              className="w-3/4 text-center py-2 rounded-md border border-yellow-400 hover:bg-yellow-400 hover:text-black transition"
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </NavLink>
          ))}

          {/* Settings in mobile */}
          <button
            onClick={handleSettings}
            className={`p-2 rounded-full border border-yellow-400 transition ${
              active
                ? "bg-yellow-400 text-black"
                : "hover:bg-yellow-400 hover:text-black"
            }`}
          >
            <FaGear size={18} />
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;
