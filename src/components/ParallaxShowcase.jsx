import { useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * MOTION: Depth-layered parallax — staged, not simultaneous.
 *
 * Only 3 layers to reduce concurrent GPU transforms:
 *   bg  — slow, blurred, low opacity  (deep background)
 *   mid — medium speed, slight blur    (mid-ground)
 *   fg  — fast, sharp, higher opacity  (foreground focus)
 *
 * RESPONSIVE via gsap.matchMedia():
 *   Desktop: full depth speeds
 *   Tablet:  75% depth
 *   Mobile:  40% depth (prevents aggressive shift)
 */
const PARALLAX_LAYERS = [
  {
    id: 'bg',
    src: '/headphone-frames/frame_020_delay-0.041s.png',
    desktopSpeed: 80,
    tabletSpeed: 60,
    mobileSpeed: 30,
    width: 'clamp(200px, 28vw, 340px)',
    opacity: 0.1,
    blur: 3,
    style: { top: '8%', left: '3%' },
  },
  {
    id: 'mid',
    src: '/headphone-frames/frame_185_delay-0.041s.png',
    desktopSpeed: 140,
    tabletSpeed: 100,
    mobileSpeed: 50,
    width: 'clamp(220px, 30vw, 380px)',
    opacity: 0.18,
    blur: 1,
    style: { top: '15%', right: '5%' },
  },
  {
    id: 'fg',
    src: '/headphone-frames/frame_000_delay-0.041s.png',
    desktopSpeed: 200,
    tabletSpeed: 140,
    mobileSpeed: 60,
    width: 'clamp(260px, 35vw, 450px)',
    opacity: 0.35,
    blur: 0,
    style: { top: '50%', left: '50%', transform: 'translate(-50%, -50%)' },
  },
];

export default function ParallaxShowcase() {
  const sectionRef = useRef(null);
  const layerRefs = useRef([]);
  const isInView = useInView(sectionRef, { once: true, margin: '-50px' });

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    /**
     * RESPONSIVE: gsap.matchMedia() creates device-specific parallax depths.
     * Each breakpoint gets appropriate speed values.
     * PERF: Single context, force3D for GPU compositing.
     */
    const mm = gsap.matchMedia();

    function setupLayers(speedKey) {
      PARALLAX_LAYERS.forEach((layer, index) => {
        const el = layerRefs.current[index];
        if (!el) return;
        const speed = layer[speedKey];

        gsap.fromTo(el,
          { y: speed },
          {
            y: -speed,
            ease: 'none',
            force3D: true,
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.5,
            },
          }
        );
      });
    }

    mm.add('(min-width: 1024px)', () => setupLayers('desktopSpeed'));
    mm.add('(min-width: 640px) and (max-width: 1023px)', () => setupLayers('tabletSpeed'));
    mm.add('(max-width: 639px)', () => setupLayers('mobileSpeed'));

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{ height: 'clamp(50vh, 70vw, 80vh)', minHeight: '400px' }}
      id="parallax-showcase"
    >
      {/* Edge gradients */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-32 sm:h-40 bg-gradient-to-b from-[#222831] to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-32 sm:h-40 bg-gradient-to-t from-[#222831] to-transparent" />
      </div>

      {/* Radial vignette */}
      <div
        className="absolute inset-0 z-20 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, transparent 20%, rgba(34,40,49,0.75) 100%)' }}
      />

      {/* Parallax layers */}
      {PARALLAX_LAYERS.map((layer, index) => (
        <div
          key={layer.id}
          ref={(el) => (layerRefs.current[index] = el)}
          className="absolute"
          style={{ ...layer.style, zIndex: index + 1, willChange: 'transform' }}
        >
          <img
            src={layer.src}
            alt=""
            loading="lazy"
            draggable={false}
            className="select-none pointer-events-none"
            style={{
              width: layer.width,
              opacity: layer.opacity,
              filter: layer.blur > 0 ? `blur(${layer.blur}px)` : 'none',
            }}
          />
        </div>
      ))}

      {/* Center headline */}
      <motion.div
        className="absolute inset-0 z-30 flex items-center justify-center text-center"
        style={{ padding: '0 var(--section-pad-x)' }}
        initial={{ opacity: 0, y: 16 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="relative">
          {/* READABILITY: Blur plate behind text */}
          <div className="absolute -inset-x-8 sm:-inset-x-12 -inset-y-6 sm:-inset-y-8 rounded-3xl -z-10 blur-plate" />

          <p className="typo-overline text-white/30 mb-3 sm:mb-4">
            Multi-Angle Precision
          </p>
          <h2
            className="typo-section text-glow-strong"
            style={{ textShadow: '0 2px 30px rgba(34,40,49,0.9), 0 0 60px rgba(255,255,255,0.1)' }}
          >
            Crafted From
            <br />
            <span className="bg-gradient-to-b from-white to-white/30 bg-clip-text text-transparent">
              Every Angle
            </span>
          </h2>
        </div>
      </motion.div>
    </section>
  );
}
