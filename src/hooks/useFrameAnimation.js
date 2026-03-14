import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 192;
const FRAME_PATH = '/headphone-frames/';

/**
 * MOTION: Premium easing — animation lingers at key moments
 * (assembled state, peak explosion) instead of linear scrub.
 */
const PREMIUM_EASE = gsap.parseEase('power2.inOut');

function getFramePath(index) {
  const padded = String(index).padStart(3, '0');
  return `${FRAME_PATH}frame_${padded}_delay-0.041s.png`;
}

/**
 * Canvas-based scroll-driven frame animation hook.
 *
 * PERF architecture:
 * - Priority-batched image preloading (critical frames first)
 * - rAF render loop (batched with browser paint)
 * - Nearest-frame fallback for unloaded frames
 * - Single ScrollTrigger (no timeline overhead)
 * - Progress communicated via ref (zero React re-renders)
 * - gsap.matchMedia() for responsive scroll distance
 *
 * @param {RefObject} canvasRef  — the <canvas> element
 * @param {RefObject} containerRef — the tall scroll container
 * @param {RefObject} progressRef — mutable [0,1] progress ref
 * @param {RefObject} scrollHeightRef — mutable ref holding current scroll height (set by ScrollSequence)
 */
export function useFrameAnimation(canvasRef, containerRef, progressRef, scrollHeightRef) {
  const imagesRef = useRef([]);
  const currentFrameRef = useRef(0);
  const rafIdRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d', { alpha: false });

    // ── Priority-batched preloading ──
    const images = new Array(TOTAL_FRAMES);
    let initialised = false;

    function loadFrame(i) {
      return new Promise((resolve) => {
        const img = new Image();
        img.src = getFramePath(i);
        img.onload = () => {
          images[i] = img;
          if (!initialised) {
            canvas.width = img.width;
            canvas.height = img.height;
            ctx.drawImage(img, 0, 0);
            initialised = true;
          }
          resolve();
        };
        img.onerror = resolve;
      });
    }

    // P1: Key states — assembled, peak exploded, end
    const p1 = [0, 1, 2, 3, 96, 97, 189, 190, 191];
    // P2: Every 4th for scrubbing
    const p2 = [];
    for (let i = 0; i < TOTAL_FRAMES; i += 4) if (!p1.includes(i)) p2.push(i);
    // P3: Fill remaining
    const p3 = [];
    for (let i = 0; i < TOTAL_FRAMES; i++) if (!p1.includes(i) && !p2.includes(i)) p3.push(i);

    (async () => {
      await Promise.all(p1.map(loadFrame));
      await Promise.all(p2.map(loadFrame));
      p3.forEach(loadFrame);
    })();

    imagesRef.current = images;

    // ── rAF render loop ──
    let pendingFrame = 0;

    function renderLoop() {
      if (pendingFrame !== currentFrameRef.current) {
        currentFrameRef.current = pendingFrame;
        const img = images[pendingFrame];
        if (img && img.complete) {
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        } else {
          // Nearest-frame fallback
          for (let o = 1; o < 6; o++) {
            const near = images[pendingFrame - o] || images[pendingFrame + o];
            if (near && near.complete) {
              ctx.drawImage(near, 0, 0, canvas.width, canvas.height);
              break;
            }
          }
        }
      }
      rafIdRef.current = requestAnimationFrame(renderLoop);
    }
    rafIdRef.current = requestAnimationFrame(renderLoop);

    // ── Single ScrollTrigger ──
    const trigger = ScrollTrigger.create({
      trigger: container,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.3,
      onUpdate: (self) => {
        const raw = self.progress;
        if (progressRef) progressRef.current = raw;

        const eased = PREMIUM_EASE(raw);
        pendingFrame = Math.min(TOTAL_FRAMES - 1, Math.floor(eased * (TOTAL_FRAMES - 1)));
      },
    });

    return () => {
      trigger.kill();
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
    };
  }, [canvasRef, containerRef, progressRef, scrollHeightRef]);

  return { currentFrame: currentFrameRef };
}
