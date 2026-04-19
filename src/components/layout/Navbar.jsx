import { useState, useEffect } from "react";
import { Link } from "react-router";
import { Menu, X, Bus } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? "bg-primary/95 backdrop-blur-sm shadow-lg py-3" : "bg-transparent py-5"}`}
    >
      <div className="container mx-auto px-4 md:px-8 flex justify-between items-center text-white">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center space-x-2 text-2xl font-serif font-bold tracking-wide"
        >
          <Bus className="h-8 w-8 text-accent" />
          <span>
            GO<span className="text-accent">BUS</span>
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          <Link
            to="/"
            className="text-accent hover:text-accent-hover transition-colors font-medium"
          >
            Home
          </Link>
          <Link
            to="/routes"
            className="text-accent hover:text-accent-hover transition-colors font-medium"
          >
            Routes
          </Link>
          <Link
            to="/schedule"
            className="text-accent hover:text-accent-hover transition-colors font-medium"
          >
            Schedule
          </Link>
          <Link
            to="/about"
            className="text-accent hover:text-accent-hover transition-colors font-medium"
          >
            Our Story
          </Link>
        </div>

        {/* CTA Button */}
        <div className="hidden md:flex items-center space-x-4">
          <Link
            to="/booking"
            className="bg-accent hover:bg-accent-hover text-white px-6 py-2 rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg"
          >
            Book Now
          </Link>
          <Link
            to="/dashboard"
            className="text-white hover:text-accent transition-colors"
          >
            <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center border border-white/20">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </div>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white focus:outline-none"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-primary-dark shadow-xl py-4 flex flex-col items-center space-y-4 text-white">
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="hover:text-accent transition-colors"
          >
            Home
          </Link>
          <Link
            to="/routes"
            onClick={() => setIsOpen(false)}
            className="hover:text-accent transition-colors"
          >
            Routes
          </Link>
          <Link
            to="/schedule"
            onClick={() => setIsOpen(false)}
            className="hover:text-accent transition-colors"
          >
            Schedule
          </Link>
          <Link
            to="/about"
            onClick={() => setIsOpen(false)}
            className="hover:text-accent transition-colors"
          >
            Our Story
          </Link>
          <Link
            to="/booking"
            onClick={() => setIsOpen(false)}
            className="bg-accent px-6 py-2 rounded-full text-white font-semibold"
          >
            Book Now
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
