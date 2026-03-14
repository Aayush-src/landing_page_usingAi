import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

/**
 * Hero Section — cinematic full-screen intro.
 *
 * RESPONSIVE:
 * - min-h-[100svh] prevents iOS address-bar overflow issues
 * - Image sizing uses clamp() for fluid scaling
 * - Typography uses .typo-hero CSS class (clamp-based)
 * - Mobile: vertical composition with centered product
 * - safe-area padding via px-[var(--section-pad-x)]
 *
 * PERF:
 * - will-change:transform on floating image for GPU layer
 * - Framer Motion entrance animations use translate3d internally
 * - Float animation reduced to 8px amplitude for subtlety
 */
export default function Hero() {
  return (
    <section
      className="relative flex flex-col items-center justify-center overflow-hidden vignette"
      style={{ minHeight: '100svh' }}
      id="hero-section"
    >
      {/* Ambient gradient orbs — RESPONSIVE: scaled down on mobile via max() */}
      <div className="ambient-orb w-[min(600px,80vw)] h-[min(600px,80vw)] bg-white/5 -top-20 -right-20 md:-top-40 md:-right-40" />
      <div className="ambient-orb w-[min(400px,60vw)] h-[min(400px,60vw)] bg-white/3 bottom-0 -left-20 md:-left-60" />

      {/* Headphone hero image — RESPONSIVE: 70vw on mobile, 50vw on desktop */}
      <motion.div
        initial={{ scale: 1.06, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 flex items-center justify-center z-0"
      >
        <motion.img
          src="/headphone-frames/frame_000_delay-0.041s.png"
          alt="Premium Audio Headphone"
          className="opacity-30 select-none"
          style={{
            width: 'clamp(280px, 55vw, 600px)',
            willChange: 'transform',
          }}
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          loading="eager"
        />
      </motion.div>

      {/* Typography — RESPONSIVE: clamp() via typo classes */}
      <div className="relative z-10 text-center w-full" style={{ padding: '0 var(--section-pad-x)' }}>
        {/* Overline */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="typo-overline text-white/40 mb-4 md:mb-6"
        >
          Introducing Premium Audio
        </motion.p>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="typo-hero text-glow-strong"
        >
          Sound.
          <br />
          <span className="bg-gradient-to-b from-white via-white to-white/40 bg-clip-text text-transparent">
            Engineered.
          </span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="typo-subheading text-white/50 tracking-wide max-w-xl mx-auto"
          style={{ marginTop: 'clamp(16px, 3vw, 32px)' }}
        >
          Designed for Silence. Crafted for Immersion.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4"
          style={{ marginTop: 'clamp(24px, 4vw, 48px)' }}
        >
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="btn-primary"
            id="hero-cta-primary"
          >
            Pre-Order Now
            <ArrowRight size={16} />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="btn-secondary"
            id="hero-cta-secondary"
          >
            Watch Film
          </motion.button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="typo-overline text-white/25">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-1.5 rounded-full bg-white/40" />
        </motion.div>
      </motion.div>
    </section>
  );
}
