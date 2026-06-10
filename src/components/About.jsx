import { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { SplitText } from 'gsap/SplitText';

const TEXT =
  'Frontend developer enfocado en PHP y Laravel, formado en Desarrollo de Aplicaciones Multiplataforma en Monlau. Construyo interfaces limpias y funcionales con una obsesión: la experiencia de usuario. En paralelo desarrollo proyectos web freelance para negocios locales, del diseño en Figma hasta el deploy en producción.';

export default function About() {
  const ref = useRef(null);

  useGSAP(
    () => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      document.fonts.ready.then(() => {
        const split = new SplitText('[data-about]', { type: 'words' });
        if (reduce) return;
        gsap.set(split.words, { color: 'rgba(23,23,18,0.16)' });
        gsap.to(split.words, {
          color: '#171712',
          stagger: 0.05,
          ease: 'none',
          scrollTrigger: { trigger: '[data-about]', start: 'top 78%', end: 'bottom 40%', scrub: 0.5 },
        });
      });

      gsap.utils.toArray('[data-fade]').forEach((el) => {
        gsap.from(el, {
          y: 40,
          opacity: 0,
          duration: 1,
          ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        });
      });
    },
    { scope: ref }
  );

  return (
    <section id="sobre-mi" ref={ref} className="px-5 md:px-10 py-24 md:py-36">
      <div data-fade className="flex justify-between border-b border-ink/15 pb-4 mb-14">
        <span className="tag text-ink-soft">01 — Sobre mí</span>
        <span className="tag text-ink-soft hidden sm:block">( design first )</span>
      </div>

      <div className="grid md:grid-cols-12 gap-10">
        <div className="md:col-span-8">
          <p data-about className="font-display font-medium text-2xl md:text-4xl leading-snug tracking-tight max-w-[26ch]">
            {TEXT}
          </p>
        </div>
        <aside className="md:col-span-4 flex flex-col gap-4 md:pt-2">
          <div data-fade className="bg-ink/[0.04] border border-ink/10 rounded-3xl p-1.5">
            <div className="bg-olive-deep text-cream rounded-[1.2rem] p-6 shadow-[inset_0_1px_1px_rgba(255,255,255,0.12)]">
              <span className="tag text-moss block mb-3">// Ahora</span>
              <p className="text-sm leading-relaxed text-cream/85">
                Software Engineer en Quadis — plataformas web del grupo (quadis.es, quadisdream.es) con Laravel, Vue.js
                e integración de IA.
              </p>
            </div>
          </div>
          <div data-fade className="bg-ink/[0.04] border border-ink/10 rounded-3xl p-1.5">
            <div className="bg-paper-dim rounded-[1.2rem] p-6">
              <span className="tag text-olive block mb-3">// Aptitudes</span>
              <ul className="text-sm leading-7 text-ink-soft">
                <li>HTML / CSS / JavaScript</li>
                <li>Laravel / PHP · Vue.js</li>
                <li>UX/UI Design · Figma</li>
                <li>SQL / Databases</li>
              </ul>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
