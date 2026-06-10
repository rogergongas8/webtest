import { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

const PROJECTS = [
  {
    num: '01',
    title: 'BcnMap',
    desc: 'Mapa 3D interactivo de Barcelona en tiempo real con chat IA integrado.',
    tags: ['JavaScript', '3D', 'IA'],
    href: 'https://github.com/rogergongas8/BcnMap',
    cta: 'Ver código',
    visual: 'map',
  },
  {
    num: '02',
    title: 'Quadis Dream',
    desc: 'Plataforma de vehículos de ocasión del grupo Quadis. UI, filtros y captación de leads.',
    tags: ['Laravel', 'Vue.js', 'Producción'],
    href: 'https://www.quadisdream.es',
    cta: 'Ver live',
    visual: 'car',
  },
  {
    num: '03',
    title: 'MangaWeb',
    desc: 'Plataforma de lectura de manga desplegada en producción en Vercel.',
    tags: ['TypeScript', 'Vercel'],
    href: 'https://letra-blanka.vercel.app',
    cta: 'Ver live',
    visual: 'manga',
  },
  {
    num: '04',
    title: 'HandTrack',
    desc: 'Tracking de manos en tiempo real con visión por computador en Python.',
    tags: ['Python', 'OpenCV'],
    href: 'https://github.com/rogergongas8/HandTrack',
    cta: 'Ver código',
    visual: 'hand',
  },
];

function Visual({ kind }) {
  if (kind === 'map')
    return (
      <div className="absolute inset-0" aria-hidden="true">
        <div
          className="absolute -inset-[20%] opacity-60"
          style={{
            backgroundImage:
              'linear-gradient(rgba(138,160,90,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(138,160,90,0.35) 1px, transparent 1px)',
            backgroundSize: '34px 34px',
            transform: 'perspective(480px) rotateX(52deg)',
            transformOrigin: 'center 28%',
          }}
        />
        <span className="absolute bottom-3 right-5 font-display font-extrabold text-7xl text-cream/10">BCN</span>
      </div>
    );
  if (kind === 'car')
    return (
      <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
        <svg viewBox="0 0 120 48" className="w-3/5 text-moss opacity-80">
          <path
            d="M8 34h6a8 8 0 0 1 16 0h34a8 8 0 0 1 16 0h10c4 0 6-2 6-6 0-5-4-7-10-8l-14-2-12-9c-2-1.5-4-2-7-2H30c-4 0-7 2-9 5l-6 9c-5 1-9 3-9 8 0 3 1 5 2 5Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle cx="22" cy="36" r="5.5" fill="none" stroke="currentColor" strokeWidth="2" />
          <circle cx="88" cy="36" r="5.5" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
        <span className="absolute bottom-3 right-5 font-display font-extrabold text-7xl text-cream/10">QD</span>
      </div>
    );
  if (kind === 'manga')
    return (
      <div className="absolute inset-5 grid grid-cols-[1.3fr_1fr] grid-rows-[1fr_1.3fr] gap-2.5" aria-hidden="true">
        <i className="border-[1.5px] border-cream/35 rounded-md" />
        <i className="border-[1.5px] border-moss/70 rounded-md" />
        <i className="border-[1.5px] border-cream/35 rounded-md" />
        <i className="border-[1.5px] border-cream/35 rounded-md" />
        <span className="absolute -bottom-1 right-2 font-display font-extrabold text-7xl text-cream/10">読む</span>
      </div>
    );
  return (
    <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
      <svg viewBox="0 0 200 200" className="h-4/5 text-moss opacity-80">
        <g stroke="currentColor" strokeWidth="1.5" fill="none">
          <path d="M60 160 75 90M75 90 70 50M75 90 95 40M75 90 115 45M75 90 130 60M75 90 138 85" />
          <circle cx="70" cy="50" r="5" />
          <circle cx="95" cy="40" r="5" />
          <circle cx="115" cy="45" r="5" />
          <circle cx="130" cy="60" r="5" />
          <circle cx="138" cy="85" r="5" />
          <circle cx="75" cy="90" r="6" />
          <circle cx="60" cy="160" r="6" />
        </g>
      </svg>
      <span className="absolute bottom-3 right-5 font-display font-extrabold text-7xl text-cream/10">CV</span>
    </div>
  );
}

export default function Projects() {
  const ref = useRef(null);

  useGSAP(
    () => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduce) return;
      const track = ref.current.querySelector('[data-track]');
      const getDistance = () => track.scrollWidth - window.innerWidth;

      gsap.to(track, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top top',
          end: () => '+=' + getDistance(),
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const counter = ref.current.querySelector('[data-counter]');
            const idx = Math.round(self.progress * (PROJECTS.length - 1)) + 1;
            counter.textContent = `0${idx} / 0${PROJECTS.length}`;
          },
        },
      });
    },
    { scope: ref }
  );

  return (
    <section id="proyectos" ref={ref} className="bg-olive-deep text-cream overflow-hidden">
      <div className="min-h-[100dvh] flex flex-col justify-center py-20">
        <div className="flex justify-between px-5 md:px-10 pb-8">
          <span className="tag text-cream/60">03 — Proyectos</span>
          <span data-counter className="tag text-moss tabular-nums">
            01 / 04
          </span>
        </div>
        <div data-track className="flex gap-6 md:gap-10 px-5 md:px-10 w-max">
          {PROJECTS.map((p) => (
            <article key={p.title} className="w-[84vw] md:w-[760px] shrink-0 bg-cream/[0.06] border border-cream/15 rounded-[2rem] p-1.5 group hover:border-moss/50 transition-colors duration-500">
              <div className="grid md:grid-cols-2 gap-1.5 h-full">
                <div className="relative rounded-[1.6rem] bg-olive overflow-hidden min-h-56 md:min-h-80 shadow-[inset_0_1px_1px_rgba(255,255,255,0.08)]">
                  <Visual kind={p.visual} />
                </div>
                <div className="p-6 md:p-8 flex flex-col">
                  <span className="tag text-moss">{p.num}</span>
                  <h3 className="font-display font-bold text-3xl md:text-4xl tracking-tight mt-3 mb-3">{p.title}</h3>
                  <p className="text-cream/70 text-sm md:text-base leading-relaxed max-w-[36ch]">{p.desc}</p>
                  <div className="flex flex-wrap gap-2 mt-5">
                    {p.tags.map((t) => (
                      <span key={t} className="tag border border-cream/20 rounded-full px-3 py-1.5 text-cream/70">
                        {t}
                      </span>
                    ))}
                  </div>
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto pt-6 inline-flex items-center gap-3 font-medium w-max"
                  >
                    {p.cta}
                    <span className="w-9 h-9 rounded-full bg-cream/10 border border-cream/15 flex items-center justify-center transition-all duration-300 group-hover:bg-moss group-hover:text-ink">
                      <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                        <path d="M4 12 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
