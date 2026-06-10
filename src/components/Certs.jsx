import { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

const CERTS = [
  ['Claude with Amazon Bedrock', 'jun 2026'],
  ['Model Context Protocol: Advanced Topics', 'may 2026'],
  ['Claude Code 101', 'abr 2026'],
  ['Introduction to Subagents', 'mar 2026'],
  ['Introduction to Agent Skills', 'mar 2026'],
  ['Introduction to Model Context Protocol', 'mar 2026'],
];

export default function Certs() {
  const ref = useRef(null);

  useGSAP(
    () => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduce) return;
      gsap.from('[data-row]', {
        y: 36,
        opacity: 0,
        stagger: 0.07,
        duration: 0.9,
        ease: 'expo.out',
        scrollTrigger: { trigger: '[data-rows]', start: 'top 82%', once: true },
      });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} className="px-5 md:px-10 py-24 md:py-36">
      <div className="flex justify-between border-b border-ink/15 pb-4 mb-6">
        <span className="tag text-ink-soft">04 — Certificaciones</span>
        <span className="tag text-ink-soft hidden sm:block">( Anthropic Academy )</span>
      </div>
      <h2 className="display text-4xl md:text-6xl uppercase mb-4">
        Construyendo <span className="serif-it normal-case text-olive">con IA.</span>
      </h2>
      <p className="text-ink-soft max-w-xl mb-14">
        Seis certificaciones de Anthropic en agentes, Claude Code y Model Context Protocol — porque el futuro del
        frontend también se orquesta.
      </p>

      <div data-rows className="border-t border-ink/15">
        {CERTS.map(([name, date]) => (
          <div
            key={name}
            data-row
            className="group flex items-baseline justify-between gap-4 border-b border-ink/15 py-5 px-1 hover:bg-ink/[0.03] transition-colors duration-300"
          >
            <h3 className="font-display font-semibold text-lg md:text-2xl tracking-tight group-hover:translate-x-2 transition-transform duration-500" style={{ transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)' }}>
              {name}
            </h3>
            <span className="tag text-ink-soft whitespace-nowrap">{date}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
