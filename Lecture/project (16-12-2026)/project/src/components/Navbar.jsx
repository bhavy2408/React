
import React, { useState } from "react";
import {Link} from 'react-router-dom'


 
const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full bg-white">

      {/* Top Announcement Bar */}
      <div className="bg-black text-white text-center py-3 px-4 text-xs sm:text-sm">
        Sign up and get 20% off your first order.{" "}
        <Link to="/login" className="underline font-semibold">
          Sign Up Now
        </Link>
      </div>

      {/* Main Navbar */}
      <nav className="flex items-center justify-between gap-5 px-5 md:px-12 lg:px-20 py-5">

        {/* Logo */}
        <a href="/" className="text-3xl font-extrabold tracking-tight">
          SHOP.CO
        </a>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-7 text-sm font-medium">

          <Link to="/ " className="hover:text-gray-500">Home </Link>
          <Link to="/products" className="hover:text-gray-500">Products</Link>

        </div>

        {/* Search Bar */}
        <div className="hidden md:flex flex-1 max-w-md bg-gray-100 rounded-full px-5 py-3 items-center gap-3">

          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-4-4" />
          </svg>

          <input
            type="text"
            placeholder="Search for products..."
            className="bg-transparent outline-none w-full text-sm"
          />

        </div>

        {/* Right Icons */}
        <div className="flex items-center gap-4">

          {/* Mobile Menu */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden"
            aria-label="Toggle menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          {/* Search Mobile */}
          <button className="md:hidden" aria-label="Search">
            <svg width="23" height="23" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-4-4" />
            </svg>
          </button>

          {/* Cart */}
          <a href="/cart" aria-label="Shopping cart">
            <svg width="24" height="24" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M5 8h14l1 13H4L5 8z" />
              <path d="M9 8V6a3 3 0 0 1 6 0v2" />
            </svg>
          </a>

          {/* User */}
          <a href="/login" aria-label="Account">
            <svg width="24" height="24" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="12" cy="7" r="4" />
              <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
            </svg>
          </a>

        </div>

      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="lg:hidden border-t border-gray-200 px-6 py-5 flex flex-col gap-5 text-sm font-medium">
          <div className="bg-gray-100 rounded-full px-4 py-3 flex gap-3">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search products..."
              className="bg-transparent outline-none w-full"
            />
          </div>

        </div>
      )}

    </header>

    
  );
};

export default Navbar;
