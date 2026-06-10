import { memo, useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

const ITEMS = ['Frontend', 'UX / UI', 'Laravel', 'Vue.js', 'Figma', 'Tailwind', 'GSAP', 'Claude AI', 'Barcelona'];

function Marquee() {
  const ref = useRef(null);

  useGSAP(
    () => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduce) return;
      gsap.to('.marquee-track', { xPercent: -50, duration: 22, ease: 'none', repeat: -1 });
    },
    { scope: ref }
  );

  const row = (key) => (
    <div key={key} className="flex items-center shrink-0">
      {ITEMS.map((it, i) => (
        <span key={i} className="flex items-center">
          <span className="font-display font-semibold uppercase tracking-tight text-xl md:text-2xl px-6 text-cream/90">{it}</span>
          <span className="serif-it text-moss text-2xl" aria-hidden="true">
            ✳
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div ref={ref} className="bg-olive-deep py-5 overflow-hidden -rotate-1 scale-[1.02] my-2" aria-hidden="true">
      <div className="marquee-track">{[0, 1].map(row)}</div>
    </div>
  );
}

export default memo(Marquee);
