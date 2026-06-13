import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from './Logo';
import { useTheme } from '../context/ThemeContext';

const links = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About' },
  { to: '/careers', label: 'Careers' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { theme } = useTheme();

  return (
    <nav className={`sticky top-0 z-50 border-b transition-colors duration-700 ${
      theme === 'light' 
        ? 'bg-white/80 backdrop-blur-md border-border' 
        : 'bg-[rgba(0,7,39,0.92)] backdrop-blur-md border-white/10'
    }`}>
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center">
          <Logo />
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive 
                    ? 'text-signal-blue' 
                    : theme === 'light' 
                      ? 'text-deep-navy hover:text-signal-blue' 
                      : 'text-gray-300 hover:text-signal-blue'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </div>

        {/* Mobile toggle */}
        <button
          className={`md:hidden p-2 rounded-lg transition-colors ${
            theme === 'light' ? 'hover:bg-ice-tint' : 'hover:bg-white/10'
          }`}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M4 6h16M4 12h16M4 18h16" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className={`md:hidden overflow-hidden border-t ${
              theme === 'light' ? 'bg-white border-border' : 'bg-[rgba(0,7,39,0.95)] border-white/10'
            }`}
          >
            <div className="flex flex-col gap-4 p-6">
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `text-sm font-medium ${
                      isActive 
                        ? 'text-signal-blue' 
                        : theme === 'light' 
                          ? 'text-deep-navy' 
                          : 'text-gray-300'
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}