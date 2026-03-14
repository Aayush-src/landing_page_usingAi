import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';

/**
 * Final CTA Section.
 * RESPONSIVE: All typography uses typo-* classes (clamp-based).
 * PERF: Entrance animations use transform+opacity only.
 */
export default function FinalCTA() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative section-padding overflow-hidden"
    >
      {/* Ambient orbs — RESPONSIVE: capped via min() */}
      <div className="ambient-orb bg-white/5 -top-20 left-1/4" style={{ width: 'min(500px, 70vw)', height: 'min(500px, 70vw)' }} />
      <div className="ambient-orb bg-white/3 bottom-0 right-1/4" style={{ width: 'min(400px, 60vw)', height: 'min(400px, 60vw)' }} />

      <div className="max-w-5xl mx-auto text-center relative z-10">
        {/* Overline */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="typo-overline text-white/30 mb-4 sm:mb-6"
        >
          The Future of Audio
        </motion.p>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 32 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="text-glow-strong mb-4 sm:mb-6"
          style={{ fontSize: 'clamp(32px, 7vw, 96px)', fontWeight: 900, letterSpacing: '-0.02em', lineHeight: 0.95 }}
        >
          Experience
          <br />
          Sound
          <br />
          <span className="bg-gradient-to-b from-white via-white to-white/30 bg-clip-text text-transparent">
            Differently
          </span>
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="typo-body text-white/40 max-w-lg mx-auto leading-relaxed"
          style={{ marginBottom: 'clamp(32px, 5vw, 56px)' }}
        >
          Premium Audio redefines what headphones can be. Pre-order now and step into the future of personal audio.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="btn-primary"
            id="final-cta-primary"
          >
            Pre-Order — $549
            <ArrowRight size={18} />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="btn-secondary"
            id="final-cta-secondary"
          >
            <Play size={16} />
            Watch the Film
          </motion.button>
        </motion.div>

        {/* Footnote */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-6 sm:mt-8 text-white/20 font-light"
          style={{ fontSize: 'clamp(10px, 1.1vw, 12px)' }}
        >
          Free shipping. 30-day returns. 2-year warranty.
        </motion.p>
      </div>
    </section>
  );
}
