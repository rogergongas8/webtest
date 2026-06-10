import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const LINKS = [
  ['Sobre mí', '#sobre-mi'],
  ['Experiencia', '#experiencia'],
  ['Proyectos', '#proyectos'],
  ['Contacto', '#contacto'],
];

export default function Nav({ visible }) {
  const ref = useRef(null);
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () =>
      setTime(
        new Intl.DateTimeFormat('es-ES', {
          hour: '2-digit',
          minute: '2-digit',
          timeZone: 'Europe/Madrid',
        }).format(new Date())
      );
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);

  useGSAP(
    () => {
      if (!visible) return;
      gsap.fromTo(
        ref.current,
        { y: -24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: 'expo.out', delay: 0.6 }
      );
      ScrollTrigger.create({
        start: 'top -140',
        onUpdate: (self) => {
          gsap.to(ref.current, {
            yPercent: self.direction === 1 ? -130 : 0,
            duration: 0.5,
            ease: 'power3.out',
            overwrite: 'auto',
          });
        },
      });
    },
    { dependencies: [visible], scope: ref }
  );

  const go = (e, href) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      ref={ref}
      className="fixed top-0 inset-x-0 z-40 opacity-0 flex items-center justify-between px-5 md:px-10 py-4 bg-paper/85 backdrop-blur-md border-b border-ink/10"
    >
      <a href="#top" onClick={(e) => go(e, 'main')} className="font-display font-extrabold tracking-tight text-lg leading-none">
        RG<span className="text-moss">.</span>
      </a>
      <nav className="hidden md:flex gap-7" aria-label="Secciones">
        {LINKS.map(([label, href]) => (
          <a key={href} href={href} onClick={(e) => go(e, href)} className="u-link tag text-ink-soft hover:text-ink transition-colors duration-300">
            {label}
          </a>
        ))}
      </nav>
      <div className="flex items-center gap-4">
        <span className="tag text-ink-soft hidden sm:block tabular-nums">BCN {time}</span>
        <a
          href="mailto:roger.gonzalbo8@gmail.com"
          className="tag bg-ink text-cream px-4 py-2.5 rounded-full hover:bg-olive transition-colors duration-300 active:scale-[0.97]"
        >
          Hablemos
        </a>
      </div>
    </header>
  );
}
