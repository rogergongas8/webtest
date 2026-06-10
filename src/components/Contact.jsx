import { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

export default function Contact() {
  const ref = useRef(null);
  const btnRef = useRef(null);

  useGSAP(
    () => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduce) return;

      gsap.from('[data-cline]', {
        yPercent: 115,
        duration: 1.2,
        stagger: 0.12,
        ease: 'expo.out',
        scrollTrigger: { trigger: ref.current, start: 'top 70%', once: true },
      });
      gsap.from('[data-cfade]', {
        y: 30,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: 'expo.out',
        scrollTrigger: { trigger: ref.current, start: 'top 55%', once: true },
      });

      // botón magnético
      const btn = btnRef.current;
      const isTouch = window.matchMedia('(max-width: 900px)').matches;
      if (isTouch) return;
      const xTo = gsap.quickTo(btn, 'x', { duration: 0.5, ease: 'power3.out' });
      const yTo = gsap.quickTo(btn, 'y', { duration: 0.5, ease: 'power3.out' });
      const move = (e) => {
        const r = btn.getBoundingClientRect();
        xTo((e.clientX - r.left - r.width / 2) * 0.3);
        yTo((e.clientY - r.top - r.height / 2) * 0.3);
      };
      const leave = () => {
        xTo(0);
        yTo(0);
      };
      btn.addEventListener('mousemove', move);
      btn.addEventListener('mouseleave', leave);
      return () => {
        btn.removeEventListener('mousemove', move);
        btn.removeEventListener('mouseleave', leave);
      };
    },
    { scope: ref }
  );

  return (
    <section id="contacto" ref={ref} className="bg-olive-deep text-cream rounded-t-[2.5rem] px-5 md:px-10 pt-24 md:pt-36 pb-8 min-h-[88dvh] flex flex-col">
      <span className="tag text-cream/60">05 — Contacto</span>
      <h2 className="display uppercase text-[12vw] md:text-[9vw] leading-[1.04] mt-8">
        <span className="block overflow-hidden">
          <span data-cline className="block">
            ¿Hacemos algo
          </span>
        </span>
        <span className="block overflow-hidden">
          <span data-cline className="serif-it normal-case text-moss block">
            bonito juntos?
          </span>
        </span>
      </h2>

      <div className="flex flex-col md:flex-row md:items-center gap-8 mt-12">
        <a
          ref={btnRef}
          data-cfade
          href="mailto:roger.gonzalbo8@gmail.com"
          className="group inline-flex items-center gap-4 bg-cream text-ink rounded-full pl-7 pr-2.5 py-2.5 font-medium text-base md:text-lg w-max will-change-transform active:scale-[0.97]"
        >
          roger.gonzalbo8@gmail.com
          <span className="w-11 h-11 rounded-full bg-moss flex items-center justify-center transition-transform duration-400 group-hover:rotate-45">
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path d="M5 19 19 5M8 5h11v11" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </a>
        <div data-cfade className="flex gap-6">
          <a href="https://github.com/rogergongas8" target="_blank" rel="noopener noreferrer" className="u-link tag text-cream/80">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/rogergongas8/" target="_blank" rel="noopener noreferrer" className="u-link tag text-cream/80">
            LinkedIn
          </a>
        </div>
      </div>

      <footer className="mt-auto pt-20 flex flex-wrap justify-between gap-2 border-t border-cream/15 py-6 text-cream/50 tag">
        <span>© 2026 Roger Gonzalbo Gaspar</span>
        <span className="serif-it normal-case tracking-normal text-sm">coding with extra aesthetics ✳</span>
        <span>React · Tailwind · GSAP</span>
      </footer>
    </section>
  );
}
