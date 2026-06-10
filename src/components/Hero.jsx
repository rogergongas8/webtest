import { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { SplitText } from 'gsap/SplitText';

export default function Hero({ start }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      if (!start) return;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduce) {
        gsap.set('[data-reveal], [data-line]', { opacity: 1, y: 0 });
        return;
      }

      document.fonts.ready.then(() => {
        const split = new SplitText('[data-headline]', { type: 'lines,words', linesClass: 'overflow-hidden' });
        const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
        tl.from(split.words, {
          yPercent: 120,
          rotate: 3,
          duration: 1.3,
          stagger: 0.045,
        })
          .fromTo('[data-reveal]', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.1 }, '-=0.8')
          .fromTo('[data-line]', { scaleX: 0 }, { scaleX: 1, duration: 1.2, ease: 'expo.inOut' }, '-=0.9');

        gsap.to('[data-scramble]', {
          duration: 1.4,
          scrambleText: { text: 'Software Engineer @ Quadis', chars: 'upperAndLowerCase', speed: 0.5 },
          delay: 1.2,
        });
      });

      // parallax suave del asterisco
      gsap.to('[data-spin]', {
        rotate: 360,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: 1 },
      });
    },
    { dependencies: [start], scope: ref }
  );

  return (
    <section ref={ref} className="relative min-h-[100dvh] flex flex-col justify-end px-5 md:px-10 pb-10 pt-28 overflow-hidden">
      <div className="flex justify-between items-start mb-auto pt-4">
        <p data-reveal className="tag text-ink-soft opacity-0 max-w-44">
          Portfolio — Vol. 02
          <br />
          Barcelona, España
        </p>
        <p data-reveal className="tag text-ink-soft opacity-0 text-right">
          [ <span data-scramble>frontend &amp; design</span> ]
        </p>
      </div>

      <h1 data-headline className="display text-[13.5vw] leading-[0.9] uppercase">
        Coding
        <br />
        with <span className="serif-it normal-case text-olive">extra</span>
        <br />
        aesthetics
        <span data-spin className="inline-block align-top text-moss text-[6vw] leading-none ml-2" aria-hidden="true">
          ✳
        </span>
      </h1>

      <div data-line className="h-px bg-ink/20 my-7 origin-left" />

      <div className="flex flex-col md:flex-row justify-between gap-6 md:items-end">
        <p data-reveal className="opacity-0 max-w-md text-ink-soft text-base md:text-lg leading-relaxed">
          Soy <strong className="text-ink font-medium">Roger Gonzalbo</strong>, software engineer en{' '}
          <strong className="text-ink font-medium">Quadis</strong>. Construyo interfaces limpias y funcionales con
          Laravel y Vue — y las visto con el cariño de quien viene del diseño.
        </p>
        <a
          data-reveal
          href="#proyectos"
          onClick={(e) => {
            e.preventDefault();
            document.querySelector('#proyectos')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="opacity-0 group inline-flex items-center gap-3 self-start md:self-auto bg-olive text-cream rounded-full pl-6 pr-2 py-2 font-medium hover:bg-olive-deep transition-colors duration-300 active:scale-[0.97]"
        >
          Ver proyectos
          <span className="w-9 h-9 rounded-full bg-cream/15 flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
              <path d="M4 12 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </a>
      </div>
    </section>
  );
}
