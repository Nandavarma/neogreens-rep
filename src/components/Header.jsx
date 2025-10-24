import { useState } from "react";
import logo from "../assets/logo.png";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-[#7B2C3B] sticky top-0 z-200 border-b border-[#ff91a5]">
      <div className="container mx-auto flex items-center justify-between max-w-[1116px] px-4 py-3">
        <img src={logo} width={160} alt="Logo" />

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <a
            href="#"
            className="relative text-white text-lg font-medium after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:w-0 after:h-[0.5px] after:bg-white hover:after:w-full transition-all"
          >
            About Us
          </a>

          <a
            href="#"
            className="relative text-white text-lg font-medium after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:w-0 after:h-[0.5px] after:bg-white hover:after:w-full transition-all"
          >
            Contact Us
          </a>

          <button className="text-[#ff91a5] text-xl py-4 px-5 rounded-4xl border border-[#ff91a5]">
            Coming Soon
          </button>
        </nav>

        {/* Mobile Hamburger */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-white focus:outline-none"
          >
            <svg
              className="w-8 h-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#7B2C3B] px-4 pb-4 space-y-4 transition-all duration-200 flex flex-col items-center">
          <a
            href="#"
            className="text-white text-lg font-medium"
            onClick={() => setIsOpen(false)}
          >
            About Us
          </a>
          <a
            href="#"
            className="text-white text-lg font-medium"
            onClick={() => setIsOpen(false)}
          >
            Contact Us
          </a>
          <button className="text-[#ff91a5] text-xl py-4 px-5 rounded-4xl border border-[#ff91a5]">
            Coming Soon
          </button>
        </div>
      )}
    </header>
  );
}
