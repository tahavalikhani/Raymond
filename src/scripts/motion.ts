// Site-wide motion. Every effect here has a still fallback: with reduced motion, or without JS,
// everything is simply shown.
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

// ---------- Smooth wheel scrolling on desktop (phones keep their own native scrolling) ----------
if (fine && !calm) {
  new Lenis({ lerp: 0.12, autoRaf: true, anchors: { offset: -80 } });
}

// ---------- Reveal on scroll: [data-reveal] gets .is-in when it comes into view ----------
document.querySelectorAll<HTMLElement>('[data-stagger]').forEach((group) =>
  [...group.children].forEach((child, i) => (child as HTMLElement).style.setProperty('--i', String(i))),
);
const io = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('is-in');
      e.target.dispatchEvent(new CustomEvent('reveal'));
      io.unobserve(e.target);
    }
  },
  { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
);
document.querySelectorAll('[data-reveal], [data-stagger]').forEach((el) => io.observe(el));

// ---------- Scroll-linked values: --hero-p (0 → 1 while the hero scrolls away) ----------
const hero = document.querySelector<HTMLElement>('[data-hero]');
if (hero && !calm) {
  let ticking = false;
  let last = '';
  let height = hero.offsetHeight;
  addEventListener('resize', () => { height = hero.offsetHeight; });
  const update = () => {
    ticking = false;
    // write only when the value changes (once the hero has scrolled away, it stays at 1 and nothing is redrawn)
    const p = Math.min(1, Math.max(0, scrollY / height)).toFixed(3);
    if (p !== last) { last = p; hero.style.setProperty('--hero-p', p); }
  };
  addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();
}
