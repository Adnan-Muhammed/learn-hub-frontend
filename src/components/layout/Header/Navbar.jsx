import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-white shadow-md fixed w-full top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <span className="text-pink-500 text-3xl">🎓</span>
          <h1 className="text-3xl font-bold text-blue-600">LearnHub</h1>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex gap-8 items-center font-semibold text-gray-700 text-lg">
          <a href="#hero" className="hover:text-blue-600">Home</a>
          <a href="#courses" className="hover:text-blue-600">Courses</a>
          <a href="#instructors" className="hover:text-blue-600">Instructors</a>
          <a href="#pricing" className="hover:text-blue-600">Pricing</a>
          <a href="#about" className="hover:text-blue-600">About Us</a>
          <a href="/login" className="text-blue-600">Log In</a>
          <a href="/register" className="bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 transition">
            Sign Up
          </a>
        </nav>

        {/* Mobile Hamburger */}
        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <FaTimes size={28} /> : <FaBars size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <nav className="md:hidden bg-white shadow-lg flex flex-col items-center py-8 space-y-6 font-semibold text-lg">
          <a href="#hero" onClick={() => setOpen(false)}>Home</a>
          <a href="#courses" onClick={() => setOpen(false)}>Courses</a>
          <a href="#instructors" onClick={() => setOpen(false)}>Instructors</a>
          <a href="#pricing" onClick={() => setOpen(false)}>Pricing</a>
          <a href="#about" onClick={() => setOpen(false)}>About Us</a>
          <a href="/login" className="text-blue-600">Log In</a>
          <a href="/register" className="bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 transition">
          Sign Up
          </a>
        </nav>
      )}
    </header>
  );
};

export default Navbar;