import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react"; 

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen((prev) => !prev);
  };

  return (
    <nav className="w-full fixed top-0 z-50  bg-white shadow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="text-black text-2xl font-bold">
              Vasu
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-4">
              <Link to="/" className="text-black hover:text-gray-700  px-3 py-2 rounded-md text-base  font-bold">
                Home
              </Link>
              <Link to="/about" className="text-black hover:text-gray-700  px-3 py-2 rounded-md text-base  font-bold">
                About
              </Link>
              <Link to="/projects" className="text-black hover:text-gray-700  px-3 py-2 rounded-md text-base  font-bold">
                Projects
              </Link>
              <Link to="/contact" className="text-black hover:text-gray-700  px-3 py-2 rounded-md text-base  font-bold">
                Contact
              </Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={toggleMobileMenu}
              className="bg-gray-900 inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-black hover:bg-gray-800 focus:outline-none focus:bg-gray-800 focus:text-black"
              aria-controls="mobile-menu"
              aria-expanded={mobileMenuOpen}
            >
              <span className="sr-only">Open main menu</span>
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden"
          id="mobile-menu"
        >
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/" onClick={toggleMobileMenu} className="text-black hover:text-gray-700  block px-3 py-2 rounded-md text-base font-medium">
              Home
            </Link>
            <Link to="/about" onClick={toggleMobileMenu} className="text-black hover:text-gray-700  block px-3 py-2 rounded-md text-base font-medium">
              About
            </Link>
            <Link to="/projects" onClick={toggleMobileMenu} className="text-black hover:text-gray-700  block px-3 py-2 rounded-md text-base font-medium">
              Projects
            </Link>
            <Link to="/contact" onClick={toggleMobileMenu} className="text-black hover:text-gray-700  block px-3 py-2 rounded-md text-base font-medium">
              Contact
            </Link>
          </div>
        </motion.div>
      )}
    </nav>
  );
}
