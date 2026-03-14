import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

/**
 * Navbar — RESPONSIVE:
 * - Mobile: just logo + CTA, nav links hidden
 * - Desktop: full nav with glassmorphism on scroll
 * PERF: scroll listener is passive, transitions on transform+opacity only.
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'py-2 sm:py-3' : 'py-3 sm:py-5'
      }`}
      style={{ transitionTimingFunction: 'var(--ease-premium)' }}
    >
      <div
        className={`mx-auto max-w-7xl flex items-center justify-between rounded-2xl transition-all duration-500 ${
          scrolled
            ? 'glass py-2.5 sm:py-3 px-4 sm:px-6 mx-3 sm:mx-4 md:mx-8'
            : 'py-0 px-4 sm:px-6'
        }`}
        style={{ transitionTimingFunction: 'var(--ease-premium)' }}
      >
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group" id="navbar-logo">
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors duration-300">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
              <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
            </svg>
          </div>
          <span className="text-xs sm:text-sm font-semibold tracking-wider uppercase">
            Premium Audio
          </span>
        </a>

        {/* Nav Links — hidden on mobile */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8">
          {['Features', 'Technology', 'Experience'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-[11px] font-medium tracking-widest uppercase text-white/50 hover:text-white transition-colors duration-300 relative group"
              id={`nav-link-${item.toLowerCase()}`}
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-white group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </div>

        {/* CTA — always visible */}
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="text-[11px] sm:text-xs font-semibold tracking-wider uppercase bg-white text-[#222831] px-4 sm:px-5 py-2 sm:py-2.5 rounded-full hover:shadow-[0_0_30px_rgba(255,255,255,0.15)] transition-shadow duration-300"
          id="nav-cta-button"
        >
          Pre-Order
        </motion.button>
      </div>
    </motion.nav>
  );
}
