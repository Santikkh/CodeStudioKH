import { BiSearch, BiX } from 'react-icons/bi';
import { useState } from 'react';
import { BiMenu } from 'react-icons/bi';
import { Link } from 'react-router-dom';

import logo from '../assets/logo.svg';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <header className="sticky top-0 z-40 bg-white/70 backdrop-blur border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <a href="/" className="flex items-center gap-2">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gray-200 shadow-soft">
                <img src={logo} alt="C-Learning" className="h-5 w-5" />
              </span>
              <span className="font-bold text-lg bg-gradient-to-r from-orange-500 via-indigo-500 to-green-500 text-transparent bg-clip-text">
                CodeStudioKH
              </span>
            </a>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <Link to="/" className="hover:text-sky-500 transition-all">
              ទំព័រដើម
            </Link>
            <Link to="/courses" className="hover:text-sky-500 transition-all">
              ថ្នាក់សិក្សា
            </Link>
            <Link to="/service" className="hover:text-sky-500 transition-all">
              សេវាកម្ម
            </Link>
            <Link to="/about" className="hover:text-sky-500 transition-all">
              អំពី​ពួក​យើង
            </Link>
            <Link to="/contact" className="hover:text-sky-500 transition-all">
              ទំនាក់ទំនង
            </Link>
          </nav>

          {/* Search + Mobile Toggle */}
          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="hidden md:flex">
              <label htmlFor="search" className="relative w-72">
                <input
                  type="search"
                  id="search"
                  placeholder="ស្វែងរក..."
                  className="w-full rounded-2xl border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-3 text-sm shadow-inner 
                             focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white"
                />
                <BiSearch
                  size={20}
                  className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400"
                />
              </label>
            </div>
            {/* Mobile Button */}
            {/* // ...existing code... */}
            <button
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 cursor-pointer"
              aria-label="Toggle Menu"
              onClick={toggleMenu}
            >
              {menuOpen ? (
                <BiX
                  size={24}
                  className="transform transition-transform rotate-90"
                />
              ) : (
                <BiMenu size={24} className="transform transition-transform " />
              )}
            </button>

            {/* // ...existing code... */}
          </div>

          {/* Mobile Menu */}
        </div>
      </div>
      {menuOpen && (
        <nav className="md:hidden bg-white border-b border-gray-100 shadow transition-all duration-400 ease-in-out">
          <div className="px-4 py-4 flex flex-col gap-4 text-sm item">
            <div className="mt-2">
              <label htmlFor="mobile-search" className="relative w-full">
                <input
                  type="search"
                  id="mobile-search"
                  placeholder="ស្វែងរក..."
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-3 text-sm shadow-inner 
                             focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white"
                />
                <BiSearch
                  size={20}
                  className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400"
                />
              </label>
            </div>
            <Link to="/" className='hover:text-sky-600'>ទំព័រដើម</Link>
            <Link to="/courses" className='hover:text-sky-600'>ថ្នាក់សិក្សា</Link>
            <Link to="/service" className='hover:text-sky-600'>សេវាកម្ម</Link>
            <Link to="/about" className='hover:text-sky-600'>អំពី​ពួក​យើង</Link>
            <Link to="/contact" className='hover:text-sky-600'>ទំនាក់ទំនង</Link>
          </div>
        </nav>
      )}
    </header>
  );
}
