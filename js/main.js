/* ============================================================
   ROGER GONZALBO — PORTFOLIO 2026
   Motor de animación: GSAP 3.13 (ScrollTrigger, ScrollSmoother,
   SplitText, ScrambleText)
   ============================================================ */

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText, ScrambleTextPlugin);

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isMobile = window.matchMedia('(max-width: 900px)').matches;

/* ------------------------------------------------------------
   SMOOTH SCROLL
   ------------------------------------------------------------ */
let smoother = null;
if (!reduceMotion && !isMobile) {
  smoother = ScrollSmoother.create({
    wrapper: '#smooth-wrapper',
    content: '#smooth-content',
    smooth: 1.2,
    effects: true,
  });
}

/* ------------------------------------------------------------
   PRELOADER → HERO INTRO
   ------------------------------------------------------------ */
const preCount = document.getElementById('preCount');
const preBar = document.getElementById('preBar');
const preloader = document.getElementById('preloader');

const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();

function heroIntro() {
  fontsReady.then(heroIntroNow);
}

function heroIntroNow() {
  const split1 = new SplitText('#heroLine1', { type: 'chars' });
  const split2 = new SplitText('#heroLine2', { type: 'chars' });

  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  tl.from([...split1.chars, ...split2.chars], {
    yPercent: 110,
    rotateX: -45,
    opacity: 0,
    duration: 1.2,
    stagger: 0.035,
  })
    .from('.hero-eyebrow', { y: 20, opacity: 0, duration: 0.8 }, '-=0.8')
    .from('.hero-sub > *', { y: 30, opacity: 0, duration: 0.9, stagger: 0.12 }, '-=0.7')
    .from('.hero-meta, .hero-bottom > *', { opacity: 0, duration: 1, stagger: 0.08 }, '-=0.6')
    .add(() => document.getElementById('nav').classList.remove('nav-hidden'), '-=0.8');

  startScramble();
}

function finishPreload() {
  const tl = gsap.timeline();
  tl.to('.preloader-inner', { opacity: 0, duration: 0.4, ease: 'power2.out' })
    .to('.preloader-curtain', {
      yPercent: -100,
      duration: 1,
      ease: 'expo.inOut',
    })
    .set(preloader, { display: 'none' })
    .add(heroIntro, '-=0.45');
}

if (reduceMotion) {
  preloader.style.display = 'none';
  document.getElementById('nav').classList.remove('nav-hidden');
  startScramble();
} else {
  const counter = { v: 0 };
  const preTween = gsap.to(counter, {
    v: 100,
    duration: 1.6,
    ease: 'power3.inOut',
    onUpdate: () => {
      preCount.textContent = Math.round(counter.v);
      preBar.style.width = counter.v + '%';
    },
    onComplete: finishPreload,
  });
  // si el tab está oculto, el rAF se congela: forzar fin tras 2.5s reales
  setTimeout(() => {
    if (preTween.progress() < 1) preTween.progress(1);
  }, 2500);
}

/* ------------------------------------------------------------
   SCRAMBLE DE ROLES (hero)
   ------------------------------------------------------------ */
function startScramble() {
  const roles = ['Data & Automation', 'Kestra + Python', 'Workflow Orchestration', 'Student · Builder'];
  if (reduceMotion) return;
  let i = 0;
  const next = () => {
    i = (i + 1) % roles.length;
    gsap.to('#scrambleRole', {
      duration: 1.2,
      scrambleText: { text: roles[i], chars: '01<>/_#', speed: 0.4 },
      ease: 'none',
      delay: 2.2,
      onComplete: next,
    });
  };
  next();
}

/* ------------------------------------------------------------
   CANVAS DE PARTÍCULAS (hero + contacto) — flujo de datos
   ------------------------------------------------------------ */
function particleField(canvasId, density) {
  const canvas = document.getElementById(canvasId);
  if (!canvas || reduceMotion) return;
  const ctx = canvas.getContext('2d');
  let w, h, parts, raf = null;

  function resize() {
    const r = canvas.parentElement.getBoundingClientRect();
    w = canvas.width = r.width * devicePixelRatio;
    h = canvas.height = r.height * devicePixelRatio;
    parts = Array.from({ length: Math.floor((r.width * r.height) / density) }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (0.2 + Math.random() * 0.6) * devicePixelRatio,
      r: (0.6 + Math.random() * 1.4) * devicePixelRatio,
      o: 0.15 + Math.random() * 0.5,
    }));
  }

  function tick() {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#2ebd85';
    for (const p of parts) {
      p.x += p.vx;
      p.y += Math.sin(p.x * 0.002) * 0.3 * devicePixelRatio;
      if (p.x > w + 10) { p.x = -10; p.y = Math.random() * h; }
      ctx.globalAlpha = p.o;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    raf = requestAnimationFrame(tick);
  }

  resize();
  window.addEventListener('resize', resize);

  // solo animar cuando es visible
  const io = new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !raf) tick();
    else if (!e.isIntersecting && raf) { cancelAnimationFrame(raf); raf = null; }
  });
  io.observe(canvas);
}
particleField('heroCanvas', 9000);
particleField('contactCanvas', 14000);

/* ------------------------------------------------------------
   TICKER INFINITO
   ------------------------------------------------------------ */
(function ticker() {
  const track = document.getElementById('tickerTrack');
  track.innerHTML += track.innerHTML + track.innerHTML;
  if (reduceMotion) return;
  gsap.to(track, { xPercent: -33.333, duration: 24, ease: 'none', repeat: -1 });
})();

/* ------------------------------------------------------------
   SOBRE MÍ — revelado palabra a palabra (scrub)
   ------------------------------------------------------------ */
fontsReady.then(function aboutReveal() {
  const el = document.getElementById('aboutText');
  const split = new SplitText(el, { type: 'words', wordsClass: 'w' });
  if (reduceMotion) {
    split.words.forEach((wd) => (wd.style.color = 'inherit'));
    return;
  }
  gsap.to(split.words, {
    color: '#11140f',
    stagger: 0.06,
    ease: 'none',
    scrollTrigger: {
      trigger: el,
      start: 'top 80%',
      end: 'bottom 45%',
      scrub: 0.6,
    },
  });
  ScrollTrigger.refresh();
});

/* ------------------------------------------------------------
   STATS — contadores + datos reales de GitHub
   ------------------------------------------------------------ */
(function stats() {
  // días construyendo desde la creación de la cuenta (2025-04-04)
  const days = Math.floor((Date.now() - new Date('2025-04-04')) / 86400000);
  document.getElementById('statDays').dataset.count = days;

  fetch('https://api.github.com/users/rogergongas8')
    .then((r) => (r.ok ? r.json() : null))
    .then((d) => {
      if (d && d.public_repos) document.getElementById('statRepos').dataset.count = d.public_repos;
    })
    .catch(() => {}); // fallback: valores estáticos del HTML

  gsap.utils.toArray('.stat-num').forEach((el) => {
    ScrollTrigger.create({
      trigger: el,
      start: 'top 88%',
      once: true,
      onEnter: () => {
        const target = parseInt(el.dataset.count, 10);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target,
          duration: reduceMotion ? 0 : 1.8,
          ease: 'power3.out',
          onUpdate: () => (el.textContent = Math.round(obj.v)),
        });
      },
    });
  });
})();

/* ------------------------------------------------------------
   PIPELINE — scroll-telling con dibujo de SVG
   ------------------------------------------------------------ */
(function pipeline() {
  const path = document.getElementById('pipePath');
  const len = path.getTotalLength();
  gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });

  const labels = ['#label1', '#label2', '#label3', '#label4'];
  const nodes = ['#node1', '#node2', '#node3', '#node4'];
  const pct = document.getElementById('pipePct');

  if (reduceMotion) {
    gsap.set(path, { strokeDashoffset: 0 });
    labels.forEach((l) => gsap.set(l, { opacity: 1 }));
    nodes.forEach((n) => document.querySelector(n).classList.add('active'));
    pct.textContent = '100%';
    return;
  }

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: '.pipeline',
      start: 'top top',
      end: '+=2600',
      pin: '.pipeline-sticky',
      scrub: 0.8,
      onUpdate: (self) => (pct.textContent = Math.round(self.progress * 100) + '%'),
    },
  });

  tl.to(path, { strokeDashoffset: 0, duration: 4, ease: 'none' }, 0);

  // los nodos están al ~0%, 30%, 62%, 88% del recorrido del path
  const stops = [0.04, 1.15, 2.45, 3.55];
  labels.forEach((label, i) => {
    tl.to(label, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, stops[i])
      .add(() => document.querySelector(nodes[i]).classList.toggle('active'), stops[i]);
    gsap.set(label, { y: 24 });
  });
})();

/* ------------------------------------------------------------
   PROYECTOS — scroll horizontal pineado
   ------------------------------------------------------------ */
(function horizontalWork() {
  const track = document.getElementById('workTrack');
  const counter = document.getElementById('workCounter');
  const total = track.children.length;

  if (reduceMotion) return;

  const getDistance = () => track.scrollWidth - window.innerWidth;

  gsap.to(track, {
    x: () => -getDistance(),
    ease: 'none',
    scrollTrigger: {
      trigger: '.work',
      start: 'top top',
      end: () => '+=' + getDistance(),
      pin: '.work-sticky',
      scrub: 0.8,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        const idx = Math.min(total, Math.max(1, Math.round(self.progress * (total - 1)) + 1));
        counter.textContent = String(idx).padStart(2, '0') + ' / ' + String(total).padStart(2, '0');
      },
    },
  });

  // parallax interno en visuales
  gsap.utils.toArray('.project-visual').forEach((vis) => {
    gsap.fromTo(
      vis.firstElementChild,
      { xPercent: -6 },
      {
        xPercent: 6,
        ease: 'none',
        scrollTrigger: {
          trigger: '.work',
          start: 'top top',
          end: () => '+=' + getDistance(),
          scrub: true,
        },
      }
    );
  });
})();

/* ------------------------------------------------------------
   ONDAS DE AUDIO (VoiceAudit) — barras generadas
   ------------------------------------------------------------ */
(function wave() {
  const el = document.getElementById('pvWave');
  if (!el) return;
  for (let i = 0; i < 42; i++) {
    const bar = document.createElement('i');
    bar.style.setProperty('--h', 10 + Math.abs(Math.sin(i * 0.5)) * 90);
    bar.style.setProperty('--d', (i * 0.05).toFixed(2) + 's');
    el.appendChild(bar);
  }
})();

/* ------------------------------------------------------------
   TERMINAL — typewriter de un flow de Kestra
   ------------------------------------------------------------ */
(function terminal() {
  const el = document.getElementById('terminalCode');
  const code = `id: portfolio_pipeline
namespace: roger.flows

tasks:
  - id: extract
    type: io.kestra.plugin.core.http.Request
    uri: https://api.github.com/users/rogergongas8

  - id: transform
    type: io.kestra.plugin.scripts.python.Script
    script: |
      import pandas as pd
      # limpiar, cruzar, dar forma

  - id: deliver
    type: io.kestra.plugin.notifications.mail.MailSend
    subject: "Datos listos ✓"`;

  if (reduceMotion) { el.textContent = code; return; }

  ScrollTrigger.create({
    trigger: el,
    start: 'top 80%',
    once: true,
    onEnter: () => {
      let i = 0;
      const type = () => {
        el.textContent = code.slice(0, i);
        i += 2;
        if (i <= code.length + 1) setTimeout(type, 18);
      };
      type();
    },
  });
})();

/* ------------------------------------------------------------
   BENTO — barras de lenguajes + reveals genéricos
   ------------------------------------------------------------ */
gsap.utils.toArray('.bento-bar i').forEach((bar) => {
  gsap.to(bar, {
    scaleX: 1,
    duration: 1.2,
    ease: 'expo.out',
    scrollTrigger: { trigger: bar, start: 'top 90%', once: true },
  });
});

gsap.utils.toArray('.bento-cell, .about-card, .stat, .stack-head, .pipeline-head, .work-head').forEach((el) => {
  if (reduceMotion) return;
  gsap.from(el, {
    y: 50,
    opacity: 0,
    filter: 'blur(6px)',
    duration: 1,
    ease: 'expo.out',
    scrollTrigger: { trigger: el, start: 'top 88%', once: true },
  });
});

/* ------------------------------------------------------------
   CONTACTO — líneas + botón magnético
   ------------------------------------------------------------ */
(function contact() {
  if (!reduceMotion) {
    gsap.utils.toArray('.contact-line').forEach((line, i) => {
      gsap.from(line.children.length ? line.children : line, {});
      gsap.from(line, {
        yPercent: 110,
        duration: 1.1,
        ease: 'expo.out',
        delay: i * 0.1,
        scrollTrigger: { trigger: '.contact-title', start: 'top 80%', once: true },
      });
    });
    gsap.from('.contact-btn, .contact-links', {
      y: 40,
      opacity: 0,
      duration: 1,
      stagger: 0.12,
      ease: 'expo.out',
      scrollTrigger: { trigger: '.contact-btn', start: 'top 90%', once: true },
    });
  }

  // botón magnético con quickTo (sin useState, física real)
  const btn = document.getElementById('magneticBtn');
  if (!btn || reduceMotion || isMobile) return;
  const xTo = gsap.quickTo(btn, 'x', { duration: 0.5, ease: 'power3.out' });
  const yTo = gsap.quickTo(btn, 'y', { duration: 0.5, ease: 'power3.out' });
  btn.addEventListener('mousemove', (e) => {
    const r = btn.getBoundingClientRect();
    xTo((e.clientX - r.left - r.width / 2) * 0.35);
    yTo((e.clientY - r.top - r.height / 2) * 0.35);
  });
  btn.addEventListener('mouseleave', () => { xTo(0); yTo(0); });
})();

/* ------------------------------------------------------------
   NAV — ocultar al bajar, mostrar al subir
   ------------------------------------------------------------ */
ScrollTrigger.create({
  start: 'top -120',
  onUpdate: (self) => {
    document.getElementById('nav').classList.toggle('nav-hidden', self.direction === 1);
  },
});

// anclas con smooth scroll
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener('click', (e) => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    if (smoother) smoother.scrollTo(target, true, 'top 80px');
    else target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
  });
});

/* ------------------------------------------------------------
   HORA LOCAL BCN
   ------------------------------------------------------------ */
(function localTime() {
  const el = document.getElementById('localTime');
  const update = () => {
    el.textContent =
      'BCN ' +
      new Intl.DateTimeFormat('es-ES', {
        hour: '2-digit',
        minute: '2-digit',
        timeZone: 'Europe/Madrid',
      }).format(new Date());
  };
  update();
  setInterval(update, 30000);
})();
