import React, { useState } from "react";
import { FiX, FiMenu } from "react-icons/fi";
import { useThemeContext } from "../context/ThemeContext";
import Navbar from "./Navbar";

export default function Layout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);  // mobile
  const [desktopOpen, setDesktopOpen] = useState(true);   // md+
  const { theme } = useThemeContext();                    // get theme from context

  return (
    <div
      className={`flex min-h-screen transition-colors ${
        theme === "dark" ? "bg-neutral-950 text-neutral-100" : "bg-neutral-50 text-neutral-900"
      }`}
    >
      {/* Mobile overlay */}
      {sidebarOpen && (
        <button
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-20 bg-black/50 md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed md:static top-0 left-0 h-screen transition-all duration-300 overflow-y-auto
          ${sidebarOpen ? "translate-x-0 w-72" : "-translate-x-full w-72"} 
          md:translate-x-0
          ${desktopOpen ? "md:w-64" : "md:w-0"} 
          ${desktopOpen ? "md:border-r" : "md:border-0"}
          ${theme === "dark" ? "bg-neutral-900 border-neutral-800" : "bg-white border-neutral-200"}
        `}
      >
        {/* Mobile top row */}
        <div
          className={`md:hidden flex items-center justify-between px-4 py-3 border-b ${
            theme === "dark" ? "border-neutral-800" : "border-neutral-200"
          }`}
        >
          <h2 className="text-lg font-semibold">Menu</h2>
          <button
            onClick={() => setSidebarOpen(false)}
            className={`p-2 rounded-md ${theme === "dark" ? "hover:bg-neutral-800" : "hover:bg-neutral-100"}`}
          >
            <FiX className="text-xl" />
          </button>
        </div>

        {/* Sidebar content */}
        <div className={`p-4 ${desktopOpen ? "md:opacity-100" : "md:opacity-0 md:pointer-events-none"}`}>
          <h2 className="hidden md:block text-xl font-bold mb-6">Workspace</h2>
          <nav className="space-y-2">
            <a className={`block px-3 py-2 rounded-lg ${theme === "dark" ? "hover:bg-neutral-800" : "hover:bg-neutral-100"}`} href="#">Home</a>
            <a className={`block px-3 py-2 rounded-lg ${theme === "dark" ? "hover:bg-neutral-800" : "hover:bg-neutral-100"}`} href="#">Datasets</a>
            <a className={`block px-3 py-2 rounded-lg ${theme === "dark" ? "hover:bg-neutral-800" : "hover:bg-neutral-100"}`} href="#">Settings</a>
          </nav>
        </div>
      </aside>

      {/* Main column */}
      <div className="flex-1 flex flex-col">
        <Navbar
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          desktopOpen={desktopOpen}
          setDesktopOpen={setDesktopOpen}
        />

        <main className="flex-1 p-4">{children}</main>
      </div>
    </div>
  );
}
