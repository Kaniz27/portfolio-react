import React, { useState } from "react";
import { NavLink } from "react-router"; 
import { FaBars } from "react-icons/fa6";
import { FaTimes } from "react-icons/fa"; 

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  const handleMenu = () => setMenuOpen(!menuOpen);

  return (
    <header
      className={
        darkMode
          ? "bg-[#3c3c3c] text-yellow-400 shadow-md sticky top-0 z-50"
          : "bg-yellow-200 text-black shadow-md sticky top-0 z-50"
      }
    >
      <div className="flex justify-between items-center px-6 py-4 max-w-7xl mx-auto">
        
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div
            className={
              darkMode
                ? "w-12 h-12 flex items-center justify-center rounded-full bg-yellow-400 text-black text-2xl shadow-md"
                : "w-12 h-12 flex items-center justify-center rounded-full bg-black text-yellow-200 text-2xl shadow-md"
            }
          >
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
                `px-3 py-1 rounded-md border transition ${
                  darkMode ? "border-yellow-400" : "border-black"
                } ${
                  isActive
                    ? darkMode
                      ? "bg-yellow-400 text-black"
                      : "bg-black text-yellow-200"
                    : darkMode
                    ? "hover:bg-yellow-400 hover:text-black"
                    : "hover:bg-black hover:text-yellow-200"
                }`
              }
            >
              {item}
            </NavLink>
          ))}

          {/* Desktop Contact Button */}
          <a
            href="https://wa.me/8801700000000"
            target="_blank"
            className={`px-2 py-1 rounded-md font-semibold border transition ${
              darkMode
                ? "bg-gray-700 text-yellow-400 border-yellow-400 hover:bg-gray-600"
                : "bg-gray-300 text-yellow-600 border-yellow-600 hover:bg-gray-400"
            }`}
          >
            Contact Me
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button onClick={handleMenu} className="md:hidden">
          {menuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className={
            darkMode
              ? "md:hidden flex flex-col items-center bg-[#2c2c2c] py-4 gap-3 border-t border-yellow-400"
              : "md:hidden flex flex-col items-center bg-yellow-300 py-4 gap-3 border-t border-black"
          }
        >
          {["Home", "About", "Projects", "Contact", "Blogs"].map((item) => (
            <NavLink
              key={item}
              to={`/${item.toLowerCase()}`}
              className={
                darkMode
                  ? "w-3/4 text-center py-2 rounded-md border border-yellow-400 hover:bg-yellow-400 hover:text-black transition"
                  : "w-3/4 text-center py-2 rounded-md border border-black hover:bg-black hover:text-yellow-200 transition"
              }
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </NavLink>
          ))}

          {/* Mobile Contact Button */}
          <a
  href="https://wa.me/8801707458796"
  target="_blank"
  className={`inline-block text-center px-4 py-2 rounded-md font-semibold border transition ${
    darkMode
      ? "bg-gray-700 text-yellow-400 border-yellow-400 hover:bg-gray-600"
      : "bg-gray-300 text-yellow-600 border-yellow-600 hover:bg-gray-400"
  }`}
>
  Contact Me
</a>

        </div>
      )}
    </header>
  );
};

export default Header;
