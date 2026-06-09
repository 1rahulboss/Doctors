import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaGithub, FaPhoneAlt } from "react-icons/fa";

// Preload functions
const preloadAbout = () => import("../pages/About");
const preloadDownload = () => import("../pages/Download");
const preloadDocs = () => import("../pages/Docs");
const preloadContact = () => import("../pages/Contact");

const Navbar = ({ theme, setTheme }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  // ✅ 1. Detect system preference on initial load (if theme not yet set)
  useEffect(() => {
    // If theme is undefined (not set by parent), use system preference
    if (theme === undefined) {
      const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setTheme(systemPrefersDark);
    }
  }, []); // Run only once on mount

  // ✅ 2. Listen for system theme changes while app is open
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e) => {
      setTheme(e.matches);
    };
    // Modern browsers support addEventListener
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    } else {
      // Fallback for older browsers
      mediaQuery.addListener(handleChange);
      return () => mediaQuery.removeListener(handleChange);
    }
  }, [setTheme]); // Re-run if setTheme changes (unlikely but safe)

  // Active link styles
  const activeLinkClass = ({ isActive }) =>
    isActive ? "text-blue-500 font-semibold" : "hover:text-blue-400 transition";

  return (
    <>
      {/* Top Bar */}
      <div className={`w-full rounded-tl-[20px] rounded-tr-[20px] px-4 sm:px-6 md:px-8 lg:px-12 py-2 sm:py-3 flex flex-wrap items-center justify-between gap-2 ${theme ? "bg-black text-white" : "bg-white text-black"} border-t border-l border-r ${theme ? "border-gray-700" : "border-gray-200"}`}>
        <div className="hidden sm:flex gap-3 text-sm md:text-base">
          <span className="flex items-center gap-1"><FaPhoneAlt size={12} /> 01600944493</span>
          <span className="flex items-center gap-1"><FaPhoneAlt size={12} /> 01937044141</span>
        </div>
        <div className="flex gap-2 sm:gap-3 ml-auto sm:ml-0">
          <a href="https://www.facebook.com/share/18g6BiWtZA/" className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border flex items-center justify-center hover:bg-blue-500 hover:text-white hover:border-blue-500 transition text-sm">
            <FaFacebookF size={14} />
          </a>
          <a href="https://www.instagram.com/rahulhalder_01?igsh=eTJ6ZzZlNnhqODln" className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border flex items-center justify-center hover:bg-blue-500 hover:text-white hover:border-blue-500 transition text-sm">
            <FaInstagram size={14} />
          </a>
          <a href="https://www.linkedin.com/in/rahul-halder-02a533415/" className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border flex items-center justify-center hover:bg-blue-500 hover:text-white hover:border-blue-500 transition text-sm">
            <FaLinkedinIn size={14} />
          </a>
          <a href="https://github.com/1rahulboss" className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border flex items-center justify-center hover:bg-blue-500 hover:text-white hover:border-blue-500 transition text-sm">
            <FaGithub size={14} />
          </a>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav className={`w-full sticky top-0 z-30 shadow-md ${
        theme ? "bg-black text-white" : "bg-white text-black"
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 md:py-4 flex items-center justify-between">
          <h1 className={`font-bold text-xl sm:text-2xl md:text-3xl tracking-tight ${
            theme ? "text-white" : "text-black"
          }`}>
            Doctors.
          </h1>

          <div className="hidden md:flex items-center gap-4 lg:gap-6 font-medium">
            <NavLink to="/" className={activeLinkClass} end>Home</NavLink>
            <NavLink to="/about" className={activeLinkClass} onMouseEnter={preloadAbout} onFocus={preloadAbout}>About</NavLink>
            <NavLink to="/download" className={activeLinkClass} onMouseEnter={preloadDownload} onFocus={preloadDownload}>Download</NavLink>
            <NavLink to="/docs" className={activeLinkClass} onMouseEnter={preloadDocs} onFocus={preloadDocs}>Docs</NavLink>
            <NavLink to="/contact" className={activeLinkClass} onMouseEnter={preloadContact} onFocus={preloadContact}>Contact</NavLink>
          </div>

          <div className="flex items-center gap-3">
            <button 
              onClick={() => setTheme(!theme)} 
              className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg border text-sm sm:text-base transition ${
                theme ? "border-white text-white hover:bg-white hover:text-black" : "border-black text-black hover:bg-black hover:text-white"
              }`}
            >
              {theme ? "☀️ Light" : "🌙 Dark"}
            </button>
            <button 
              onClick={() => setMenuOpen(!menuOpen)} 
              className="md:hidden text-2xl sm:text-3xl focus:outline-none"
              aria-label="Menu"
            >
              ☰
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Sidebar Overlay */}
      {menuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden" 
          onClick={() => setMenuOpen(false)} 
        />
      )}

      {/* Mobile Sidebar Menu */}
      <div className={`fixed top-0 right-0 h-full w-64 sm:w-80 z-50 shadow-xl transform transition-transform duration-300 ease-in-out ${
        menuOpen ? "translate-x-0" : "translate-x-full"
      } ${theme ? "bg-black text-white" : "bg-white text-black"}`}>
        <div className="flex justify-end p-4">
          <button onClick={() => setMenuOpen(false)} className="text-3xl font-light focus:outline-none">&times;</button>
        </div>
        <div className="flex flex-col gap-6 px-6 text-lg font-medium">
          <NavLink to="/" onClick={() => setMenuOpen(false)} className={activeLinkClass} end>Home</NavLink>
          <NavLink to="/about" onClick={() => setMenuOpen(false)} onMouseEnter={preloadAbout} className={activeLinkClass}>About</NavLink>
          <NavLink to="/download" onClick={() => setMenuOpen(false)} onMouseEnter={preloadDownload} className={activeLinkClass}>Download</NavLink>
          <NavLink to="/docs" onClick={() => setMenuOpen(false)} onMouseEnter={preloadDocs} className={activeLinkClass}>Docs</NavLink>
          <NavLink to="/contact" onClick={() => setMenuOpen(false)} onMouseEnter={preloadContact} className={activeLinkClass}>Contact</NavLink>
        </div>
      </div>
    </>
  );
};

export default Navbar;