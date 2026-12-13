// Page motion, one code path for every browser, no dependencies.
// - Panels: sticky sheets. This script sets where each one sticks (--stick) and how far the next sheet
//   has covered it (--cover, 0 to 1); CSS does the rest.
// - Reveals: [data-reveal] blocks get `is-in` once, the first time they come into view.
// - [data-scroll="pass"]: decoration only. --p goes 0 to 1 while the element crosses the screen.
// - The header nav marks the section in view; --page is the reading progress.
// Nothing runs under reduced motion: the `motion` class is absent and the page is plain flow.

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

function start() {
  const root = document.documentElement;
  const header = document.querySelector<HTMLElement>('.site-header');
  const panels = [...document.querySelectorAll<HTMLElement>('[data-panel]')];
  const passes = [...document.querySelectorAll<HTMLElement>('[data-scroll="pass"]')];
  const anchors = [...document.querySelectorAll<HTMLElement>('.anchor[id]')];
  const links = [...document.querySelectorAll<HTMLAnchorElement>('.site-header a[href^="#"]')];
  const last = new Map<HTMLElement, string>();

  let scheduled = false;
  let stopped = false;
  let current = '';

  const write = (el: HTMLElement, name: string, value: string) => {
    const key = `${name}:${value}`;
    if (last.get(el) === key) return;
    last.set(el, key);
    el.style.setProperty(name, value);
  };

  // A sheet that fits the screen sticks under the header. A taller one keeps scrolling until its end is
  // well inside the screen, so its last lines can be read before the next sheet covers them.
  const place = () => {
    const viewport = window.innerHeight;
    const top = header?.offsetHeight ?? 0;
    for (const panel of panels) {
      const height = panel.offsetHeight;
      const stick = height <= viewport - top + 2 ? top : viewport * 0.72 - height;
      panel.style.setProperty('--stick', `${Math.round(stick)}px`);
    }
  };

  const update = () => {
    scheduled = false;
    if (stopped) return;

    // Read everything first, then write, so the browser lays out once per frame.
    const viewport = window.innerHeight;
    const top = header?.offsetHeight ?? 0;
    const scrollable = root.scrollHeight - viewport;
    const scrolled = window.scrollY;
    const panelTops = panels.map((panel) => panel.getBoundingClientRect().top);
    const passRects = passes.map((el) => el.getBoundingClientRect());
    const anchorTops = anchors.map((anchor) => anchor.getBoundingClientRect().top);

    root.style.setProperty('--page', scrollable > 0 ? clamp(scrolled / scrollable).toFixed(4) : '0');

    panels.forEach((panel, index) => {
      const next = panelTops[index + 1];
      const cover = next === undefined ? 0 : clamp((viewport - next) / Math.max(1, viewport - top));
      write(panel, '--cover', cover.toFixed(3));
      panel.toggleAttribute('data-covered', cover > 0.97);
    });

    passes.forEach((el, index) => {
      const rect = passRects[index];
      write(el, '--p', clamp((viewport - rect.top) / (viewport + rect.height)).toFixed(4));
    });

    // The section in view is the last one whose start has passed the upper third of the screen.
    let active = '';
    anchors.forEach((anchor, index) => {
      if (anchorTops[index] <= viewport * 0.35) active = anchor.id;
    });
    if (active !== current) {
      current = active;
      for (const link of links) {
        if (link.hash === `#${active}`) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      }
    }
  };

  const schedule = () => {
    if (scheduled || stopped) return;
    scheduled = true;
    requestAnimationFrame(update);
  };

  const reveal = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-in');
        reveal.unobserve(entry.target);
      }
    },
    { threshold: 0.15 },
  );
  document.querySelectorAll('[data-reveal]').forEach((el) => reveal.observe(el));

  const resize = new ResizeObserver(() => {
    place();
    schedule();
  });
  panels.forEach((panel) => resize.observe(panel));

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', () => {
    place();
    schedule();
  });
  place();
  update();

  // If the visitor turns reduced motion on mid-visit, drop back to the static page.
  reduced.addEventListener('change', () => {
    if (!reduced.matches) return;
    stopped = true;
    reveal.disconnect();
    resize.disconnect();
    root.classList.remove('motion');
    root.style.removeProperty('--page');
    for (const el of [...panels, ...passes]) {
      el.style.removeProperty('--stick');
      el.style.removeProperty('--cover');
      el.style.removeProperty('--p');
      el.removeAttribute('data-covered');
    }
  });
}

// The `motion` class is set in <head> before first paint (see Base.astro), so layout never shifts here.
if (document.documentElement.classList.contains('motion')) start();
