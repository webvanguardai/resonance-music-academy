'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { name: 'Courses', href: '#courses' },
  { name: 'Teachers', href: '#teachers' },
  { name: 'Pricing', href: '#pricing' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-navy/95 backdrop-blur-md shadow-2xl'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <svg
            width="40"
            height="40"
            viewBox="0 0 40 40"
            fill="none"
            className="transition-transform group-hover:scale-110"
          >
            <circle cx="20" cy="20" r="19" stroke="#E8C547" strokeWidth="2" />
            <path
              d="M25 8v18c0 3.314-2.686 6-6 6s-6-2.686-6-6 2.686-6 6-6c1.5 0 2.873.554 3.923 1.467L25 8z"
              fill="#E8C547"
            />
            <path
              d="M25 8l3-1.5v8L25 16V8z"
              fill="#E8C547"
              opacity="0.7"
            />
          </svg>
          <span className="font-heading text-xl font-bold text-cream tracking-wide">
            Resonance
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-cream/80 hover:text-gold transition-colors text-sm font-medium tracking-wide uppercase"
            >
              {link.name}
            </a>
          ))}
          <a
            href="https://wa.me/971585324519?text=Hi%20Resonance!%20I'd%20like%20to%20book%20a%20trial%20lesson."
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gold text-navy font-semibold px-6 py-2.5 rounded-full text-sm hover:bg-gold-light transition-all hover:shadow-lg hover:shadow-gold/20"
          >
            WhatsApp Us
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-cream p-2"
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {mobileOpen ? (
              <path d="M6 6l12 12M6 18L18 6" />
            ) : (
              <path d="M3 6h18M3 12h18M3 18h18" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-navy/98 backdrop-blur-xl border-t border-gold/10"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-cream/80 hover:text-gold text-lg font-medium"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="https://wa.me/971585324519"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gold text-navy font-semibold px-6 py-3 rounded-full text-center mt-2"
              >
                WhatsApp Us
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
