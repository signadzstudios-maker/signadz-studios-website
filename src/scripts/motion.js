import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const root = document.documentElement;
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

let lenis = null;

/* ---------- Things that work with or without motion ---------- */
function initMenu() {
  const btn = document.querySelector('.menu-toggle');
  if (!btn) return;
  const close = () => {
    root.classList.remove('menu-open');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-label', 'Open menu');
    lenis?.start();
  };
  btn.addEventListener('click', () => {
    const open = !root.classList.contains('menu-open');
    root.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    open ? lenis?.stop() : lenis?.start();
  });
  $$('.menu-panel a').forEach((a) => a.addEventListener('click', close));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  window.matchMedia('(min-width: 981px)').addEventListener('change', (e) => { if (e.matches) close(); });
}

function initBeforeAfter() {
  $$('.ba').forEach((ba) => {
    const input = ba.querySelector('input[type="range"]');
    if (!input) return;
    const set = (v) => ba.style.setProperty('--pos', v + '%');
    input.addEventListener('input', () => set(input.value));
    set(input.value);
    if (reduce) return;
    // A gentle one-time hint that the slider moves.
    ScrollTrigger.create({
      trigger: ba, start: 'top 70%', once: true,
      onEnter: () => {
        const o = { v: Number(input.value) };
        gsap.timeline()
          .to(o, { v: 28, duration: .8, ease: 'power2.inOut', onUpdate: () => set(o.v) })
          .to(o, { v: 50, duration: .9, ease: 'power2.inOut', onUpdate: () => set(o.v), onComplete: () => { input.value = 50; } });
      },
    });
  });
}

function setCountsFinal() {
  $$('[data-count]').forEach((el) => { el.textContent = format(Number(el.dataset.count)) + (el.dataset.suffix || ''); });
}
// Years (1900-2100) stay plain; other numbers get Indian digit grouping.
const format = (n) => { const v = Math.round(n); return v >= 1900 && v <= 2100 ? String(v) : v.toLocaleString('en-IN'); };

/* ---------- Loader: logo reveal on first visit of the session ---------- */
function runLoader() {
  const loader = document.querySelector('.loader');
  if (!loader || root.classList.contains('no-loader')) return Promise.resolve();
  try { sessionStorage.setItem('sz-intro', '1'); } catch (e) {}
  lenis?.stop();
  return new Promise((resolve) => {
    const tl = gsap.timeline({
      defaults: { ease: 'power3.inOut' },
      onComplete: () => { loader.remove(); lenis?.start(); },
    });
    const q = (sel) => loader.querySelector(sel);
    // The logo assembles: the brush ring spins in, the triangle mark lands, the wordmark rises.
    gsap.set(q('.ring'), { rotation: -140, scale: .7 });
    gsap.set(q('.tri'), { scale: .4, yPercent: 14 });
    gsap.set(q('.word'), { yPercent: 105, opacity: 1 });
    tl.to(q('.bar i'), { scaleX: 1, duration: 1, ease: 'power2.inOut' }, 0)
      .to(q('.ring'), { opacity: 1, rotation: 0, scale: 1, duration: .8, ease: 'expo.out' }, 0)
      .to(q('.tri'), { opacity: 1, scale: 1, yPercent: 0, duration: .55, ease: 'back.out(1.7)' }, .3)
      .to(q('.word'), { yPercent: 0, duration: .5, ease: 'power3.out' }, .5)
      .to([q('.lg'), q('.word-wrap')], { scale: .94, opacity: 0, duration: .3, ease: 'power2.in' }, 1.1)
      .to(q('.bar'), { opacity: 0, duration: .2 }, 1.05)
      .to(q('.curtain'), { scaleY: 1, duration: .4 }, 1.15)
      .add(resolve, 1.45)
      .to(loader, { yPercent: -100, duration: .6, ease: 'power4.inOut' }, 1.45);
  });
}

/* ---------- Smooth scroll ---------- */
function initLenis() {
  lenis = new Lenis({ lerp: 0.1, anchors: { offset: -90 } });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

/* ---------- Entrance reveals ---------- */
function initReveals(heroReady) {
  const inHero = (el) => !!el.closest('[data-hero]');

  const make = (el, build) => {
    if (inHero(el)) {
      heroReady.then(() => build(gsap.timeline({ delay: Number(el.dataset.delay || 0) })));
    } else {
      build(gsap.timeline({ delay: Number(el.dataset.delay || 0), scrollTrigger: { trigger: el, start: 'top 86%', once: true } }));
    }
  };

  $$('[data-split]').forEach((el) => make(el, (tl) => tl.to(el.querySelectorAll('.ln > span'), { y: 0, duration: 1.05, ease: 'power4.out', stagger: .09 })));
  $$('[data-reveal="fade"]').forEach((el) => make(el, (tl) => tl.to(el, { opacity: 1, y: 0, duration: .9, ease: 'power3.out' })));
  $$('[data-reveal="stagger"]').forEach((el) => make(el, (tl) => tl.to(el.children, { opacity: 1, y: 0, duration: .8, ease: 'power3.out', stagger: .09 })));
  $$('[data-reveal="mask"]').forEach((el) => make(el, (tl) => tl.to(el, { clipPath: 'inset(0% 0 0 0)', duration: 1.2, ease: 'power4.inOut' })));

  // Pixel reveal: a grid of tiles in the section colour dissolves in random order.
  $$('.pixel-wrap').forEach((wrap) => {
    const cols = wrap.offsetWidth < 500 ? 6 : 10;
    const rows = Math.max(4, Math.round(cols * (wrap.offsetHeight / Math.max(1, wrap.offsetWidth))));
    const grid = document.createElement('div');
    grid.className = 'pixel-grid';
    grid.setAttribute('aria-hidden', 'true');
    grid.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
    grid.style.gridTemplateRows = `repeat(${rows}, 1fr)`;
    for (let i = 0; i < cols * rows; i++) grid.appendChild(document.createElement('i'));
    wrap.appendChild(grid);
    make(wrap, (tl) => tl.to(grid.children, { opacity: 0, duration: .25, ease: 'none', stagger: { each: .018, from: 'random' }, onComplete: () => grid.remove() }));
  });

  // Counters
  $$('[data-count]').forEach((el) => {
    const end = Number(el.dataset.count);
    const from = Number(el.dataset.from || 0);
    const suffix = el.dataset.suffix || '';
    const o = { v: from };
    el.textContent = format(from) + suffix;
    make(el, (tl) => tl.to(o, { v: end, duration: 1.8, ease: 'power2.out', onUpdate: () => { el.textContent = format(o.v) + suffix; } }));
  });
}

/* ---------- Accent marker strokes draw in when their heading appears ---------- */
let heroGate = Promise.resolve();
function initMarkers() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-on'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -12% 0px' });
  $$('.it').forEach((el) => {
    if (el.closest('[data-hero]')) heroGate.then(() => el.classList.add('is-on'));
    else io.observe(el);
  });
}

/* ---------- Parallax ---------- */
function initParallax() {
  const mm = gsap.matchMedia();
  mm.add({ desktop: '(min-width: 761px)', mobile: '(max-width: 760px)' }, (ctx) => {
    const factor = ctx.conditions.desktop ? 1 : 0.45;
    $$('[data-speed]').forEach((el) => {
      const s = Number(el.dataset.speed) * 120 * factor;
      gsap.fromTo(el, { y: -s }, { y: s, ease: 'none', scrollTrigger: { trigger: el.closest('section') || el, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
    // Images inside .media drift inside their frame.
    $$('[data-parallax-img] img').forEach((img) => {
      gsap.set(img, { scale: 1.15 });
      gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
  });
}

/* ---------- Hover: 3D tilt ---------- */
function initTilt() {
  if (!finePointer) return;
  $$('[data-tilt]').forEach((el) => {
    const max = Number(el.dataset.tilt) || 7;
    if (!el.querySelector('.tilt-glare')) {
      const g = document.createElement('span');
      g.className = 'tilt-glare';
      g.setAttribute('aria-hidden', 'true');
      el.appendChild(g);
    }
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
    const rx = gsap.quickTo(el, 'rotationX', { duration: .6, ease: 'power3.out' });
    const ry = gsap.quickTo(el, 'rotationY', { duration: .6, ease: 'power3.out' });
    gsap.set(el, { transformPerspective: 900 });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      ry((px - .5) * max * 2);
      rx((.5 - py) * max * 2);
      el.style.setProperty('--gx', px * 100 + '%');
      el.style.setProperty('--gy', py * 100 + '%');
    });
    el.addEventListener('pointerleave', () => { rx(0); ry(0); });
  });
}

/* ---------- Micro-interactions: magnetic buttons, click ripple ---------- */
function initMagnetic() {
  if (!finePointer) return;
  $$('[data-magnetic]').forEach((el) => {
    const x = gsap.quickTo(el, 'x', { duration: .5, ease: 'power3.out' });
    const y = gsap.quickTo(el, 'y', { duration: .5, ease: 'power3.out' });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      x((e.clientX - r.left - r.width / 2) * .28);
      y((e.clientY - r.top - r.height / 2) * .35);
    });
    el.addEventListener('pointerleave', () => {
      gsap.to(el, { x: 0, y: 0, duration: .8, ease: 'elastic.out(1, .4)', overwrite: true });
    });
  });
}

function initRipple() {
  document.addEventListener('pointerdown', (e) => {
    const el = e.target.closest('.btn, .float-cta a, .chip span');
    if (!el) return;
    const r = el.getBoundingClientRect();
    const d = Math.max(r.width, r.height) * 2;
    const s = document.createElement('span');
    s.className = 'ripple';
    s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
    el.appendChild(s);
    s.addEventListener('animationend', () => s.remove());
  });
}

/* ---------- Custom cursor ---------- */
function initCursor() {
  if (!finePointer) return;
  const c = document.querySelector('.cursor');
  if (!c) return;
  root.classList.add('has-cursor');
  const lbl = c.querySelector('.lbl');
  const x = gsap.quickTo(c, 'x', { duration: .35, ease: 'power3.out' });
  const y = gsap.quickTo(c, 'y', { duration: .35, ease: 'power3.out' });
  let shown = false;
  window.addEventListener('pointermove', (e) => { x(e.clientX); y(e.clientY); if (!shown) { shown = true; gsap.to(c, { opacity: 1, duration: .3 }); } }, { passive: true });
  document.addEventListener('pointerover', (e) => {
    const view = e.target.closest('[data-cursor]');
    const link = e.target.closest('a, button, input, select, textarea, summary, label');
    c.classList.toggle('is-view', !!view);
    c.classList.toggle('is-link', !view && !!link);
    if (view) lbl.textContent = view.dataset.cursor;
  });
  document.addEventListener('pointerleave', () => gsap.to(c, { opacity: 0, duration: .2 }));
  document.addEventListener('pointerenter', () => gsap.to(c, { opacity: 1, duration: .2 }));
}

/* ---------- Header hide on scroll ---------- */
function initHeader() {
  const h = document.querySelector('.site-header');
  if (!h) return;
  let last = 0;
  const onScroll = (y) => {
    if (root.classList.contains('menu-open')) return;
    h.classList.toggle('is-hidden', y > 240 && y > last);
    h.classList.toggle('is-scrolled', y > 20);
    last = y;
  };
  if (lenis) lenis.on('scroll', ({ scroll }) => onScroll(scroll));
  else window.addEventListener('scroll', () => onScroll(window.scrollY), { passive: true });
}

/* ---------- Rotating word ---------- */
function initRotator(animate = true) {
  $$('.rotator').forEach((r) => {
    const track = r.firstElementChild;
    const n = track.children.length;
    if (n < 2) return;
    // Each phrase stays on one line; if the widest one is wider than the
    // headline column (small phones), shrink the rotator's text just enough.
    const fit = () => {
      r.style.fontSize = '';
      const avail = r.parentElement.getBoundingClientRect().width;
      const widest = Math.max(...[...track.children].map((s) => {
        const g = document.createRange(); g.selectNodeContents(s); return g.getBoundingClientRect().width;
      }));
      if (widest > avail && avail > 0) r.style.fontSize = `${Math.floor((avail / widest) * 1000) / 1000}em`;
    };
    fit();
    document.fonts?.ready.then(fit);
    let rw = innerWidth;
    addEventListener('resize', () => { if (innerWidth !== rw) { rw = innerWidth; fit(); } }, { passive: true });
    if (!animate) return;
    let i = 0;
    // Start only once the hero headline has finished sliding in, so the first
    // word change never overlaps the intro animation.
    const start = () => setInterval(() => {
      if (document.hidden) return;
      i = (i + 1) % n;
      track.style.transform = `translateY(${-i * 1.05}em)`;
    }, 2400);
    heroGate.then(() => setTimeout(start, 1600));
  });
}

/* ---------- Interactive 3D hero object (lazy) ---------- */
function initHero3D() {
  const host = document.querySelector('.hero-3d');
  if (!host) return;
  const load = () => import('./hero3d.js').then((m) => m.mountHero3D(host)).catch(() => {});
  if ('requestIdleCallback' in window) requestIdleCallback(load, { timeout: 1500 });
  else setTimeout(load, 600);
}

/* ---------- Boot ---------- */
export function initMotion() {
  clearTimeout(window.__szFallback);
  initMenu();

  if (reduce) {
    root.classList.add('no-loader');
    $$('.it').forEach((el) => el.classList.add('is-on'));
    setCountsFinal();
    initRotator(false);
    initBeforeAfter();
    initHeader();
    return;
  }

  initLenis();
  const heroReady = runLoader();
  heroGate = heroReady;
  initMarkers();
  initReveals(heroReady.then(() => new Promise((r) => setTimeout(r, root.classList.contains('no-loader') ? 80 : 0))));
  initParallax();
  initTilt();
  initMagnetic();
  initRipple();
  initCursor();
  initHeader();
  initRotator();
  initBeforeAfter();
  initHero3D();

  // Images loading late can shift layout: refresh trigger positions.
  window.addEventListener('load', () => ScrollTrigger.refresh());
}
