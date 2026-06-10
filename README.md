# Roger Gonzalbo — Portfolio 2026

Portfolio personal de una sola página. Estética **"Data Editorial"**: negro OLED + crema editorial, acento esmeralda, tipografías Clash Display y Satoshi.

## Stack

- HTML + CSS + JavaScript vanilla — sin build, sin dependencias npm.
- [GSAP 3.13](https://gsap.com) por CDN: ScrollTrigger, ScrollSmoother, SplitText y ScrambleText (todos gratuitos desde la 3.13).

## Animaciones

| Sección | Efecto |
|---|---|
| Preloader | Contador 0–100 + cortina con `expo.inOut` |
| Hero | SplitText por caracteres, scramble cíclico de roles, partículas en canvas |
| Sobre mí | Revelado palabra a palabra con scrub + contadores con datos en vivo de la API de GitHub |
| Pipeline | Scroll-telling pineado: SVG que se dibuja, nodos que se encienden, contador RUN % |
| Proyectos | Scroll horizontal secuestrado con parallax interno y visuales generativos por proyecto |
| Stack | Bento grid con terminal que tipea un flow de Kestra y barras animadas |
| Contacto | Líneas con máscara, botón magnético (`gsap.quickTo`), hora de Barcelona en vivo |

Respeta `prefers-reduced-motion` (todo el contenido visible sin animaciones).

## Desarrollo local

```bash
python3 -m http.server 4173
# → http://localhost:4173
```

## Deploy

Es un sitio estático: arrastra la carpeta a [Vercel](https://vercel.com), Netlify o GitHub Pages y listo.

## Personalizar

- **Textos y proyectos**: todo en `index.html` (descripciones de proyectos inferidas de los repos — edítalas a tu gusto).
- **Colores**: variables CSS en la cabecera de `css/style.css` (`--accent`, `--bg`, `--cream`).
- **Imágenes/vídeos reales**: cada `.project-visual` admite un `<img>` o `<video>` como reemplazo del visual generativo.
