import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MenuIcon, XIcon, SunIcon, MoonIcon, ZapIcon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const navLinks = [
  { label: 'Products', href: '#products' },
  { label: 'Developers', href: '#developers' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Docs', href: '#docs' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 dark:bg-navy-900/80 bg-white/80 backdrop-blur-xl dark:border-navy-700 border-gray-200 border-b">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center shadow-glow group-hover:scale-110 transition-transform">
            <ZapIcon size={16} className="text-white" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-sm font-bold dark:text-white text-gray-900 tracking-tight">Tapsys</span>
            <span className="text-[10px] dark:text-emerald-400 text-emerald-600 font-semibold tracking-wider uppercase">Payment Gateway</span>
          </div>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm dark:text-gray-400 text-gray-600 hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors font-medium">
              {link.label}
            </a>
          ))}
        </div>

        {/* Right actions */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="w-9 h-9 rounded-lg dark:bg-navy-800 bg-gray-100 dark:border-navy-700 border-gray-200 border flex items-center justify-center dark:text-gray-400 text-gray-600 hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors"
            aria-label="Toggle theme">
            {theme === 'dark' ? <SunIcon size={16} /> : <MoonIcon size={16} />}
          </button>
          <Link
            to="/login"
            className="text-sm dark:text-gray-300 text-gray-700 hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors px-4 py-2 font-medium">
            Login
          </Link>
          <Link
            to="/signup"
            className="text-sm font-semibold bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-teal-500 hover:to-emerald-400 text-white px-5 py-2.5 rounded-lg transition-all shadow-glow hover:shadow-glow-lg transform hover:scale-105">
            Get Started
          </Link>
        </div>

        {/* Mobile toggle */}
        <div className="md:hidden flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="w-9 h-9 rounded-lg dark:bg-navy-800 bg-gray-100 flex items-center justify-center dark:text-gray-400 text-gray-600"
            aria-label="Toggle theme">
            {theme === 'dark' ? <SunIcon size={16} /> : <MoonIcon size={16} />}
          </button>
          <button
            className="dark:text-gray-400 text-gray-600 hover:text-emerald-500 p-1"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu">
            {mobileOpen ? <XIcon size={22} /> : <MenuIcon size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden dark:bg-navy-800 bg-white dark:border-navy-700 border-gray-200 border-t px-6 py-4 space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="block text-sm dark:text-gray-400 text-gray-600 hover:text-emerald-500 transition-colors py-2 font-medium">
                {link.label}
              </a>
            ))}
            <div className="pt-3 dark:border-navy-700 border-gray-200 border-t flex flex-col gap-2">
              <Link
                to="/login"
                className="text-sm font-medium dark:text-gray-300 text-gray-700 py-2 text-center dark:bg-navy-700 bg-gray-100 rounded-lg">
                Login
              </Link>
              <Link
                to="/signup"
                className="text-sm font-semibold bg-gradient-to-r from-emerald-400 to-teal-500 text-white py-2.5 rounded-lg text-center">
                Get Started Free
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}