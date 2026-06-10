import { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

export default function Preloader({ onDone }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduce) {
        onDone();
        return;
      }
      const counter = { v: 0 };
      const tl = gsap.timeline({ onComplete: onDone });
      tl.to(counter, {
        v: 100,
        duration: 1.5,
        ease: 'power3.inOut',
        onUpdate: () => {
          ref.current.querySelector('[data-count]').textContent = Math.round(counter.v);
          gsap.set('[data-bar]', { scaleX: counter.v / 100 });
        },
      })
        .to('[data-word]', { yPercent: -110, duration: 0.5, ease: 'expo.in' })
        .to(ref.current, { yPercent: -100, duration: 0.9, ease: 'expo.inOut' }, '-=0.1');

      // tab oculto: el rAF se congela, forzar fin a los 2.5s reales
      const t = setTimeout(() => tl.progress() < 1 && tl.progress(1), 2500);
      return () => clearTimeout(t);
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className="fixed inset-0 z-50 flex flex-col justify-between bg-olive-deep text-cream p-6 md:p-10">
      <div className="flex justify-between items-start">
        <span className="tag">Roger Gonzalbo Gaspar</span>
        <span className="tag">BCN — 2026</span>
      </div>
      <div className="flex items-end justify-between gap-6">
        <div className="overflow-hidden">
          <p data-word className="serif-it text-3xl md:text-5xl">
            extra aesthetics loading
          </p>
        </div>
        <span data-count className="display text-7xl md:text-9xl tabular-nums">
          0
        </span>
      </div>
      <div className="h-px bg-cream/20 w-full overflow-hidden">
        <div data-bar className="h-full w-full origin-left scale-x-0 bg-moss" />
      </div>
    </div>
  );
}
