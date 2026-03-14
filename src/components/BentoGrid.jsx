import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Headphones,
  BatteryFull,
  AudioLines,
  Feather,
  Disc3,
  Bluetooth,
} from 'lucide-react';

/**
 * Bento grid feature cards.
 * Layout: Row 1 (2+1), Row 2 (1+1+1), Row 3 (1+2 image).
 */
const FEATURES = [
  {
    id: 'spatial-audio',
    icon: AudioLines,
    title: 'Spatial Audio',
    description: 'Immersive 360° soundstage with dynamic head tracking for cinema-grade listening.',
    large: true,
    gradient: 'from-white/5 via-transparent to-transparent',
  },
  {
    id: 'battery',
    icon: BatteryFull,
    title: '40hr Battery',
    description: 'All-day power. 10 min charge gives 4 hours.',
    large: false,
    gradient: 'from-transparent via-white/3 to-transparent',
  },
  {
    id: 'anc',
    icon: Headphones,
    title: 'Adaptive ANC',
    description: 'AI-powered noise cancellation that adapts to your environment.',
    large: false,
    gradient: 'from-transparent to-white/5',
  },
  {
    id: 'lightweight',
    icon: Feather,
    title: 'Ultra Light Frame',
    description: 'Just 250g. Aerospace-grade materials.',
    large: false,
    gradient: 'from-white/3 to-transparent',
  },
  {
    id: 'drivers',
    icon: Disc3,
    title: 'Hi-Res Drivers',
    description: 'Custom 40mm planar magnetic drivers. Frequency response up to 40kHz.',
    large: false,
    gradient: 'from-transparent via-transparent to-white/5',
  },
  {
    id: 'connectivity',
    icon: Bluetooth,
    title: 'Seamless Pairing',
    description: 'Bluetooth 5.3 multipoint. Switch devices instantly.',
    large: false,
    gradient: 'from-white/5 to-transparent',
  },
];

/**
 * PERF: Animations use transform + opacity only.
 * RESPONSIVE: Card padding scales with clamp().
 */
function BentoCard({ feature, index }) {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: '-40px' });

  return (
    <motion.div
      ref={cardRef}
      className="relative group rounded-2xl sm:rounded-3xl overflow-hidden"
      initial={{ opacity: 0, y: 30, scale: 0.97 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{
        duration: 0.7,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      id={`bento-card-${feature.id}`}
    >
      <div className="absolute inset-0 glass rounded-2xl sm:rounded-3xl" />

      {/* Hover gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

      {/* Hover glow edge */}
      <div
        className="absolute -inset-px rounded-2xl sm:rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.08) 0%, transparent 50%)' }}
      />

      {/* Content — RESPONSIVE: padding uses clamp() */}
      <div
        className="relative z-10 h-full flex flex-col justify-between"
        style={{
          padding: feature.large ? 'clamp(20px, 3vw, 40px)' : 'clamp(16px, 2.5vw, 32px)',
          minHeight: feature.large ? 'clamp(200px, 25vw, 320px)' : 'clamp(150px, 18vw, 210px)',
        }}
      >
        <div>
          <motion.div
            className="rounded-xl bg-white/5 flex items-center justify-center mb-4 sm:mb-5 group-hover:bg-white/10 group-hover:scale-105 transition-all duration-400"
            style={{ width: 'clamp(36px, 4vw, 44px)', height: 'clamp(36px, 4vw, 44px)' }}
            whileHover={{ rotate: 4 }}
          >
            <feature.icon
              size={18}
              strokeWidth={1.5}
              className="text-white/70 group-hover:text-white transition-colors duration-400"
            />
          </motion.div>

          <h3
            className="font-bold tracking-tight mb-1.5 text-glow"
            style={{ fontSize: feature.large ? 'clamp(18px, 2.5vw, 26px)' : 'clamp(15px, 1.8vw, 20px)' }}
          >
            {feature.title}
          </h3>

          <p
            className="font-light text-white/40 leading-relaxed group-hover:text-white/60 transition-colors duration-400"
            style={{ fontSize: feature.large ? 'clamp(13px, 1.4vw, 16px)' : 'clamp(11px, 1.2vw, 14px)', maxWidth: feature.large ? '340px' : 'none' }}
          >
            {feature.description}
          </p>
        </div>

        {feature.large && (
          <div className="mt-4 sm:mt-6">
            <div className="flex items-center gap-3">
              <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" />
              <span className="typo-overline text-white/20" style={{ fontSize: '10px' }}>Learn More</span>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function BentoGrid() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-60px' });

  return (
    <section
      ref={sectionRef}
      id="features"
      className="section-padding relative overflow-hidden"
    >
      {/* Section heading */}
      <motion.div
        className="text-center mb-12 sm:mb-16 md:mb-24"
        initial={{ opacity: 0, y: 24 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="typo-overline text-white/30 mb-3 sm:mb-4">Engineered Details</p>
        <h2 className="typo-section text-glow">
          Every Detail
          <br />
          <span className="bg-gradient-to-b from-white to-white/30 bg-clip-text text-transparent">
            Perfected
          </span>
        </h2>
      </motion.div>

      {/* Bento grid — RESPONSIVE: 1-col on mobile, 3-col on md+ */}
      <div className="max-w-6xl mx-auto space-y-3 sm:space-y-4 md:space-y-5">
        {/* Row 1: Large (2-col) + small */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 md:gap-5">
          <div className="md:col-span-2">
            <BentoCard feature={FEATURES[0]} index={0} />
          </div>
          <div className="md:col-span-1">
            <BentoCard feature={FEATURES[1]} index={1} />
          </div>
        </div>

        {/* Row 2: 3 equal */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 md:gap-5">
          <BentoCard feature={FEATURES[2]} index={2} />
          <BentoCard feature={FEATURES[3]} index={3} />
          <div className="sm:col-span-2 md:col-span-1">
            <BentoCard feature={FEATURES[4]} index={4} />
          </div>
        </div>

        {/* Row 3: Small + image showcase (2-col) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 md:gap-5">
          <div className="md:col-span-1">
            <BentoCard feature={FEATURES[5]} index={5} />
          </div>
          <div className="md:col-span-2 relative overflow-hidden rounded-2xl sm:rounded-3xl">
            <div className="glass rounded-2xl sm:rounded-3xl h-full relative flex items-center justify-center overflow-hidden"
                 style={{ minHeight: 'clamp(160px, 18vw, 210px)' }}>
              <img
                src="/headphone-frames/frame_000_delay-0.041s.png"
                alt="Premium Audio Headphone"
                className="opacity-25 select-none"
                style={{ width: 'clamp(180px, 40%, 300px)' }}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#222831]/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 sm:bottom-6 left-5 sm:left-8 right-5 sm:right-8">
                <p className="typo-overline text-white/25" style={{ fontSize: '10px' }}>Premium Audio</p>
                <p className="font-bold text-glow mt-1" style={{ fontSize: 'clamp(14px, 1.8vw, 20px)' }}>
                  Where Engineering Meets Art
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
