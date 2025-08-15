import React, { useState } from "react";
import { FiMenu } from "react-icons/fi";
import { useThemeContext } from "../context/ThemeContext";

const Navbar = ({ sidebarOpen, setSidebarOpen, desktopOpen, setDesktopOpen }) => {
  const { theme, setTheme } = useThemeContext();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuItems = ["Home", "Projects", "About"];

  return (
    <nav
      className={`w-full shadow-md px-4 py-3 flex items-center justify-between ${
        theme === "dark" ? "bg-neutral-900 text-neutral-100" : "bg-white text-neutral-900"
      }`}
    >
      <div className="flex items-center gap-2">
        <button
          onClick={() => {
            if (window.innerWidth < 768) setSidebarOpen(!sidebarOpen);
            else setDesktopOpen(!desktopOpen);
          }}
          className={`p-2 rounded-md ${theme === "dark" ? "hover:bg-neutral-800" : "hover:bg-neutral-100"}`}
        >
          <FiMenu className="text-xl" />
        </button>
        <span className="text-xl font-bold">ConvDataExplorer</span>
      </div>

      <div className="hidden md:flex gap-4">
        {menuItems.map((item) => (
          <a key={item} href="#" className="hover:underline">{item}</a>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className={`p-2 rounded-md ${theme === "dark" ? "bg-gray-700 text-white" : "bg-gray-200 text-black"}`}
        >
          {theme === "dark" ? "☀️" : "🌙"}
        </button>

        <button
          className="md:hidden p-2 rounded-md hover:bg-gray-300"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          ☰
        </button>
      </div>

      {mobileMenuOpen && (
        <div
          className={`absolute top-full left-0 w-full flex flex-col gap-2 p-4 z-10 ${
            theme === "dark" ? "bg-neutral-900 text-neutral-100" : "bg-white text-neutral-900"
          } md:hidden shadow-md`}
        >
          {menuItems.map((item) => (
            <a key={item} href="#" className="hover:underline" onClick={() => setMobileMenuOpen(false)}>
              {item}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
