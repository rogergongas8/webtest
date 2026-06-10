import { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

const JOBS = [
  {
    period: '2026 — hoy',
    role: 'Software Engineer',
    org: 'Quadis · Barcelona',
    points: [
      'Desarrollo full-stack de quadis.es y quadisdream.es',
      'Features y componentes UI/UX con Laravel y Vue.js',
      'Integración de soluciones de IA en producto digital',
    ],
    tags: ['Laravel', 'Vue.js', 'IA'],
  },
  {
    period: '2025 — 2026',
    role: 'Software Development Intern',
    org: 'Quadis · Barcelona',
    points: [
      'Componentes UI, filtros y captación de leads en Laravel',
      'Pipelines de datos en producción con Kestra y Python',
      'App interna de monitorización con Streamlit, Azure y Docker',
    ],
    tags: ['PHP', 'Kestra', 'Docker'],
  },
  {
    period: '2024 — 2026',
    role: 'DAM — Desarrollo Multiplataforma',
    org: 'Monlau Formación Profesional',
    points: [
      'Java, C#, Python y bases de datos',
      'Proyectos propios: mapas 3D, visión por computador, APIs',
      'Freelance web para negocios locales en paralelo',
    ],
    tags: ['Java', 'C#', 'Python'],
  },
];

export default function Experience() {
  const ref = useRef(null);

  useGSAP(
    () => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduce) return;
      gsap.utils.toArray('[data-job]').forEach((el, i) => {
        gsap.from(el, {
          y: 70,
          opacity: 0,
          rotate: i % 2 ? 1.2 : -1.2,
          duration: 1.1,
          ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        });
      });
    },
    { scope: ref }
  );

  return (
    <section id="experiencia" ref={ref} className="bg-olive-deep text-cream px-5 md:px-10 py-24 md:py-36 rounded-t-[2.5rem]">
      <div className="flex justify-between border-b border-cream/15 pb-4 mb-6">
        <span className="tag text-cream/60">02 — Experiencia</span>
        <span className="tag text-cream/60 hidden sm:block">( camino recorrido )</span>
      </div>
      <h2 className="display text-4xl md:text-6xl uppercase mb-16">
        Del aula <span className="serif-it normal-case text-moss">a producción.</span>
      </h2>

      <div className="flex flex-col gap-5 max-w-4xl mx-auto">
        {JOBS.map((j) => (
          <article key={j.role} data-job className="bg-cream/[0.06] border border-cream/15 rounded-3xl p-1.5">
            <div className="rounded-[1.3rem] p-6 md:p-8 grid md:grid-cols-12 gap-4 shadow-[inset_0_1px_1px_rgba(255,255,255,0.07)]">
              <div className="md:col-span-3">
                <span className="tag text-moss">{j.period}</span>
              </div>
              <div className="md:col-span-6">
                <h3 className="font-display font-bold text-2xl tracking-tight">{j.role}</h3>
                <p className="text-cream/60 text-sm mb-4">{j.org}</p>
                <ul className="text-sm leading-7 text-cream/80">
                  {j.points.map((p) => (
                    <li key={p} className="flex gap-2">
                      <span className="text-moss" aria-hidden="true">
                        →
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="md:col-span-3 flex md:flex-col flex-wrap gap-2 md:items-end content-start">
                {j.tags.map((t) => (
                  <span key={t} className="tag border border-cream/20 rounded-full px-3 py-1.5 text-cream/70">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
