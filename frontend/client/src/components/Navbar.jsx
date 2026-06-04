import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaBars, FaTimes } from "react-icons/fa";

export const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full bg-gray-800 text-white fixed top-0 z-20 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center h-16 px-6">
        {/* Logo */}
        <div className="text-2xl font-bold">
          Info<span className="text-amber-400 font-serif">Stream</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          <NavLink
            to="/"
            className="hover:text-amber-400 transition-colors duration-300"
          >
            Home
          </NavLink>
          <NavLink
            to="/trending"
            className="hover:text-amber-400 transition-colors duration-300"
          >
            Trending
          </NavLink>
           <NavLink
            to="/entertainment"
            className="hover:text-amber-400 transition-colors duration-300"
          >
            Entainment
          </NavLink>
          <NavLink to= "/search" className="hover:text-amber-400 transition-colors duration-300 "  >
          <input
            type="text"
            placeholder="Search..."
            className="px-3 py-1 rounded-lg bg-gray-100 text-gray-800 focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
          </NavLink>
        </div>

        
        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-gray-700 flex flex-col items-center gap-4 py-6"
          >
            <NavLink
              to="/"
              onClick={() => setOpen(false)}
              className="hover:text-amber-400 transition-colors duration-300"
            >
              Home
            </NavLink>
            <NavLink
              to="/trending"
              onClick={() => setOpen(false)}
              className="hover:text-amber-400 transition-colors duration-300"
            >
              Trending
            </NavLink>
             <NavLink
            to="/entertainment"
            className="hover:text-amber-400 transition-colors duration-300"
          >
            Entainment
          </NavLink>
             <NavLink
              to="/news"
              onClick={() => setOpen(false)}
              className="hover:text-amber-400 transition-colors duration-300"
            >
              News
            </NavLink>
            <NavLink
              to="/search"
              onClick={() => setOpen(false)}
              className="hover:text-amber-400 transition-colors duration-300 text-white bg-amber-500 px-4 py-2 rounded-lg"
            >
              Search
            </NavLink>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

 