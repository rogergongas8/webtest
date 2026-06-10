# Roger Gonzalbo — Coding with extra aesthetics ✳

Portfolio personal v2. React + Vite + Tailwind 4 + GSAP. Estética **"Extra Aesthetics"**: papel crema + tinta + verde oliva (la marca personal de mi LinkedIn), tipografía gigante Archivo + acentos en Instrument Serif itálica.

## Stack

- **React 19 + Vite** — componentes en `src/components/`
- **Tailwind CSS 4** — tokens de diseño en `src/index.css` (`@theme`)
- **GSAP 3.13 + @gsap/react** — ScrollTrigger, SplitText, ScrambleText

## Secciones y animaciones

| Sección | Efecto |
|---|---|
| Preloader | Contador + "extra aesthetics loading" + cortina oliva |
| Hero | Motto gigante con SplitText por palabras, scramble del rol, asterisco que rota con el scroll |
| Marquee | Cinta oliva inclinada con skills en loop infinito |
| Sobre mí | Revelado palabra a palabra (scrub) + cards double-bezel |
| Experiencia | Cards Quadis/Monlau que entran con rotación alternada |
| Proyectos | Scroll horizontal pineado: BcnMap, Quadis Dream, MangaWeb, HandTrack |
| Certificaciones | Lista editorial de las 6 certs de Anthropic con stagger |
| Contacto | Líneas con máscara + botón magnético + footer con el motto |

Respeta `prefers-reduced-motion`.

## Desarrollo

```bash
npm install
npm run dev      # → http://localhost:4173
npm run build    # → dist/
```

## Deploy

`npm run build` y sube `dist/` a Vercel/Netlify (o conecta el repo y listo).

## Personalizar

- Contenido: cada sección es un componente en `src/components/`.
- Colores y fuentes: `@theme` en `src/index.css`.
- Los visuales de proyecto (`Projects.jsx → Visual`) admiten sustituirse por `<img>`/`<video>` reales.
