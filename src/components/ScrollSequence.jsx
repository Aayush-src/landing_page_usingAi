import { useRef, useEffect, useState } from 'react';
import { useFrameAnimation } from '../hooks/useFrameAnimation';

/**
 * MOTION DESIGN: Staged features with rest zones between phases.
 *
 * Phase 1 (0.06–0.16):  Drivers separate — first reveal
 * Rest    (0.16–0.22):  Breathing space
 * Phase 2 (0.22–0.32):  Headband separates
 * Rest    (0.32–0.37):  Breathing space
 * Phase 3 (0.37–0.47):  Cushion + noise isolation
 * Rest    (0.47–0.52):  Anticipation pause
 * Phase 4 (0.52–0.62):  Internal PCB reveal
 * Rest    (0.62–0.76):  Long cinematic pause
 * Phase 5 (0.76–0.90):  Reassembly moment
 *
 * Each callout appears only during its phase window,
 * preventing visual noise from simultaneous text.
 */
const FEATURES = [
  {
    id: 'drivers',
    label: 'Hi-Res Drivers',
    description: 'Precision-tuned 40mm neodymium drivers deliver studio-grade clarity.',
    progressStart: 0.06,
    progressEnd: 0.16,
    position: 'left',
  },
  {
    id: 'band',
    label: 'Engineered Comfort',
    description: 'Aerospace-grade aluminum headband with adaptive pressure distribution.',
    progressStart: 0.22,
    progressEnd: 0.32,
    position: 'right',
  },
  {
    id: 'cushion',
    label: 'Noise Isolation',
    description: 'Memory foam cushions with acoustic seal geometry. 98% noise reduction.',
    progressStart: 0.37,
    progressEnd: 0.47,
    position: 'left',
  },
  {
    id: 'pcb',
    label: 'Intelligent Processing',
    description: 'Custom DSP chip with spatial audio and adaptive ANC algorithms.',
    progressStart: 0.52,
    progressEnd: 0.62,
    position: 'right',
  },
  {
    id: 'reassemble',
    label: 'Reassembled. Perfected.',
    description: 'Every component in harmony. Sound the way it was meant to be heard.',
    progressStart: 0.78,
    progressEnd: 0.90,
    position: 'center',
  },
];

/**
 * PERF: Pure CSS-driven text visibility.
 * Only animates transform + opacity (GPU composited).
 * No Framer Motion = zero overhead during scroll.
 *
 * READABILITY: Dark blur plate behind text ensures
 * It is readable over product images at any scroll point.
 *
 * RESPONSIVE: On mobile, left/right callouts are centered
 * to avoid text being clipped at edges.
 */
function FeatureCallout({ feature, progress }) {
  const isActive = progress >= feature.progressStart && progress <= feature.progressEnd;

  const baseTransition = 'opacity 0.45s cubic-bezier(0.22,1,0.36,1), transform 0.45s cubic-bezier(0.22,1,0.36,1)';

  // RESPONSIVE: On mobile (<768px), all callouts go to bottom-center
  // On desktop, respect left/right/center positioning
  const isCenterStyle = feature.position === 'center';

  return (
    <div
      className={`absolute z-30 px-4 sm:px-6 ${
        feature.position === 'left'
          ? 'left-4 sm:left-6 md:left-16 lg:left-24 text-left md:text-left bottom-[18%] sm:bottom-auto sm:top-1/2'
          : feature.position === 'right'
          ? 'right-4 sm:right-6 md:right-16 lg:right-24 text-left md:text-right bottom-[18%] sm:bottom-auto sm:top-1/2'
          : 'left-1/2 text-center top-[12%] sm:top-[15%]'
      }`}
      style={{
        maxWidth: isCenterStyle ? '90vw' : 'min(380px, 85vw)',
        opacity: isActive ? 1 : 0,
        transform: isCenterStyle
          ? `translate3d(-50%, ${isActive ? 0 : 20}px, 0)`
          : feature.position === 'left'
          ? `translate3d(0, ${isActive ? (window.innerWidth < 640 ? 0 : -50) : (window.innerWidth < 640 ? 16 : -50)}%, 0)`
          : `translate3d(0, ${isActive ? (window.innerWidth < 640 ? 0 : -50) : (window.innerWidth < 640 ? 16 : -50)}%, 0)`,
        transition: baseTransition,
        willChange: isActive ? 'transform, opacity' : 'auto',
        pointerEvents: isActive ? 'auto' : 'none',
      }}
    >
      {/* READABILITY: Blur plate — guarantees contrast */}
      <div className="absolute -inset-x-3 -inset-y-2 sm:-inset-x-4 sm:-inset-y-3 rounded-2xl -z-10 blur-plate" />

      {/* Accent line */}
      {!isCenterStyle && (
        <div
          className={`h-px w-8 sm:w-10 mb-2 sm:mb-3 ${
            feature.position === 'right'
              ? 'md:ml-auto bg-gradient-to-l from-white/50 to-transparent'
              : 'bg-gradient-to-r from-white/50 to-transparent'
          }`}
        />
      )}

      <h3
        className={`font-bold tracking-tight mb-1.5 sm:mb-2 text-glow ${
          isCenterStyle
            ? 'typo-section text-glow-strong'
            : ''
        }`}
        style={{
          fontSize: isCenterStyle ? undefined : 'clamp(18px, 3vw, 32px)',
          textShadow: '0 2px 20px rgba(34,40,49,0.9), 0 0 40px rgba(255,255,255,0.1)',
        }}
      >
        {feature.label}
      </h3>
      <p
        className="font-light text-white/55 leading-relaxed"
        style={{
          fontSize: 'clamp(12px, 1.5vw, 16px)',
          textShadow: '0 1px 8px rgba(34,40,49,0.8)',
        }}
      >
        {feature.description}
      </p>
    </div>
  );
}

export default function ScrollSequence() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const progressRef = useRef(0);
  const scrollHeightRef = useRef(300);
  const [displayProgress, setDisplayProgress] = useState(0);
  const rafRef = useRef(null);

  /**
   * PERF: Sync progress ref → React state via rAF.
   * Only triggers re-render at browser paint rate, not on every scroll tick.
   * Comparison check avoids unnecessary renders when progress hasn't changed.
   */
  useEffect(() => {
    let lastValue = 0;
    function sync() {
      const current = progressRef.current;
      // Only update state if progress changed meaningfully (avoids redundant renders)
      if (Math.abs(current - lastValue) > 0.002) {
        lastValue = current;
        setDisplayProgress(current);
      }
      rafRef.current = requestAnimationFrame(sync);
    }
    rafRef.current = requestAnimationFrame(sync);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, []);

  useFrameAnimation(canvasRef, containerRef, progressRef, scrollHeightRef);

  /**
   * RESPONSIVE: Scroll distance uses clamp()
   * Desktop: 300vh — full cinematic experience
   * Tablet:  ~225vh (capped by clamp)
   * Mobile:  180vh — snappy, no drag
   */
  const scrollHeight = 'clamp(180vh, 40vw + 200vh, 300vh)';

  return (
    <section id="technology" className="relative">
      <div ref={containerRef} className="relative" style={{ height: scrollHeight }}>
        {/* Pinned viewport */}
        <div className="sticky top-0 w-full overflow-hidden flex items-center justify-center" style={{ height: '100svh' }}>
          {/*
            READABILITY: Multi-layer vignette system.
            1. Radial vignette — dims edges, focuses center
            2. Left gradient — backs left-positioned text
            3. Right gradient — backs right-positioned text
            4. Bottom gradient — backs mobile bottom-positioned text
          */}
          <div
            className="absolute inset-0 pointer-events-none z-20"
            style={{
              background: 'radial-gradient(ellipse at center, transparent 25%, rgba(34,40,49,0.85) 100%)',
            }}
          />
          {/* Side masks — RESPONSIVE: narrower on mobile */}
          <div
            className="absolute inset-y-0 left-0 pointer-events-none z-20"
            style={{
              width: 'clamp(20%, 30vw, 35%)',
              background: 'linear-gradient(to right, rgba(34,40,49,0.65) 0%, transparent 100%)',
            }}
          />
          <div
            className="absolute inset-y-0 right-0 pointer-events-none z-20"
            style={{
              width: 'clamp(20%, 30vw, 35%)',
              background: 'linear-gradient(to left, rgba(34,40,49,0.65) 0%, transparent 100%)',
            }}
          />
          {/* RESPONSIVE: Bottom mask for mobile callouts */}
          <div
            className="absolute inset-x-0 bottom-0 pointer-events-none z-20 sm:hidden"
            style={{
              height: '40%',
              background: 'linear-gradient(to top, rgba(34,40,49,0.8) 0%, transparent 100%)',
            }}
          />

          {/* Canvas */}
          <canvas
            ref={canvasRef}
            className="scroll-sequence-canvas z-10"
            style={{
              width: 'clamp(260px, 75vw, 850px)',
              willChange: 'contents',
            }}
          />

          {/* Progress bar */}
          <div className="absolute bottom-5 sm:bottom-8 left-1/2 -translate-x-1/2 z-30">
            <div className="w-24 sm:w-32 h-0.5 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-white/30 rounded-full"
                style={{
                  width: `${displayProgress * 100}%`,
                  transition: 'width 0.1s linear',
                }}
              />
            </div>
          </div>

          {/* Feature callouts */}
          {FEATURES.map((feature) => (
            <FeatureCallout
              key={feature.id}
              feature={feature}
              progress={displayProgress}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
