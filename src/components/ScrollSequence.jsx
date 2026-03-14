import { useRef, useEffect, useState } from 'react';
import { useFrameAnimation } from '../hooks/useFrameAnimation';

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
 * FeatureCallout
 * RESPONSIVE LAYOUT FIX: Separates structural positioning (wrapper) from
 * CSS transform animation (inner div). This ensures it perfectly aligns
 * on both mobile (centered bottom) and desktop (lateral middle) without 
 * relying on brittle inline translate% calculations against window width.
 */
function FeatureCallout({ feature, progress }) {
  const isActive = progress >= feature.progressStart && progress <= feature.progressEnd;
  const isCenter = feature.position === 'center';

  // Base layout wrapper classes
  let layoutClasses = "";
  if (isCenter) {
    layoutClasses = "left-1/2 top-[12%] sm:top-[16%] -translate-x-1/2 w-[90vw] text-center";
  } else if (feature.position === 'left') {
    layoutClasses = "left-1/2 sm:left-6 md:left-12 lg:left-24 bottom-[8%] sm:bottom-auto sm:top-1/2 -translate-x-1/2 sm:translate-x-0 sm:-translate-y-1/2 w-[90vw] sm:w-auto max-w-[340px] text-center sm:text-left";
  } else {
    layoutClasses = "left-1/2 sm:left-auto sm:right-6 md:right-12 lg:right-24 bottom-[8%] sm:bottom-auto sm:top-1/2 -translate-x-1/2 sm:translate-x-0 sm:-translate-y-1/2 w-[90vw] sm:w-auto max-w-[340px] text-center sm:text-right";
  }

  // Determine flex alignment for accent lines and content
  const flexAlign = isCenter ? "items-center" : (feature.position === 'right' ? "items-center sm:items-end" : "items-center sm:items-start");

  return (
    <div className={`absolute z-30 pointer-events-none ${layoutClasses}`}>
      <div 
        className={`relative transition-all duration-500 ease-out flex flex-col ${flexAlign} px-4 py-3 sm:p-0`}
        style={{
          opacity: isActive ? 1 : 0,
          transform: isActive ? 'translateY(0)' : 'translateY(24px)',
          willChange: 'transform, opacity',
          pointerEvents: isActive ? 'auto' : 'none',
        }}
      >
        {/* READABILITY: Blur plate dynamically scales behind the content */}
        <div className="absolute -inset-x-2 -inset-y-2 sm:-inset-x-6 sm:-inset-y-4 rounded-3xl -z-10 blur-plate opacity-90" />
        
        {!isCenter && (
          <div
            className={`h-px w-10 sm:w-12 mb-3 sm:mb-4 bg-gradient-to-r from-white/60 to-transparent ${
              feature.position === 'right' ? 'sm:bg-gradient-to-l from-white/60 to-transparent' : ''
            }`}
          />
        )}
        
        <h3 className={`font-bold tracking-tight mb-2 text-glow ${isCenter ? 'typo-section text-glow-strong' : ''}`}
            style={{ 
              fontSize: isCenter ? undefined : 'clamp(18px, 3vw, 28px)',
              textShadow: '0 2px 20px rgba(34,40,49,0.95), 0 0 30px rgba(255,255,255,0.15)' 
            }}>
          {feature.label}
        </h3>
        
        <p className="font-light text-white/60 leading-relaxed"
           style={{ 
             fontSize: 'clamp(13px, 1.5vw, 16px)', 
             textShadow: '0 1px 12px rgba(34,40,49,1)' 
           }}>
          {feature.description}
        </p>
      </div>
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

  useEffect(() => {
    let lastValue = 0;
    function sync() {
      const current = progressRef.current;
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

  // RESPONSIVE SCROLL HEIGHT FIX
  // Explicit calc() inside clamp is safe, but standardizing to min(max()) or
  // safe fallback ensures container height doesn't break on mobile browsers.
  return (
    <section id="technology" className="relative">
      <div ref={containerRef} className="relative w-full" style={{ height: 'clamp(200vh, 250vh, 300vh)' }}>
        {/* Pinned viewport */}
        <div className="sticky top-0 w-full overflow-hidden flex items-center justify-center" style={{ height: '100svh' }}>
          
          <div
            className="absolute inset-0 pointer-events-none z-20"
            style={{ background: 'radial-gradient(ellipse at center, transparent 25%, rgba(34,40,49,0.85) 100%)' }}
          />
          
          <div
            className="absolute inset-y-0 left-0 pointer-events-none z-20"
            style={{ width: 'clamp(10%, 25vw, 35%)', background: 'linear-gradient(to right, rgba(34,40,49,0.7) 0%, transparent 100%)' }}
          />
          <div
            className="absolute inset-y-0 right-0 pointer-events-none z-20"
            style={{ width: 'clamp(10%, 25vw, 35%)', background: 'linear-gradient(to left, rgba(34,40,49,0.7) 0%, transparent 100%)' }}
          />
          
          {/* Mobile bottom mask to guarantee contrast behind callouts */}
          <div
            className="absolute inset-x-0 bottom-0 pointer-events-none z-20 sm:hidden"
            style={{ height: '35%', background: 'linear-gradient(to top, rgba(34,40,49,0.95) 0%, transparent 100%)' }}
          />

          {/* Canvas */}
          <canvas
            ref={canvasRef}
            className="scroll-sequence-canvas z-10"
            style={{ width: 'clamp(260px, 75vw, 850px)', willChange: 'contents' }}
          />

          {/* Progress bar */}
          <div className="absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 z-30">
            <div className="w-20 sm:w-32 h-1 sm:h-0.5 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-white/40 rounded-full"
                style={{ width: `${displayProgress * 100}%`, transition: 'width 0.1s linear' }}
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
