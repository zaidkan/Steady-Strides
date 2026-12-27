/**
 * Progressive motion. Every base state in CSS is the finished state, so with
 * no JS, reduced motion, or print the page is complete and still.
 */

/**
 * Share (0 to 1) of a connector that should be drawn at this scroll position.
 * It starts as the connector enters and finishes around mid-screen. Both ends
 * are kept inside the distance the page can really scroll, so a connector that
 * is on screen at load starts at 0 and one near the bottom still finishes.
 */
export function drawnShare(
  top: number,
  bottom: number,
  viewport: number,
  scrolled: number,
  maxScroll: number,
): number {
  const start = Math.max(0, scrolled + top - 0.9 * viewport);
  const end = Math.min(
    Math.max(scrolled + bottom - 0.45 * viewport, start + 0.35 * viewport),
    maxScroll - 8,
  );
  if (end <= start) return 1;
  return Math.min(1, Math.max(0, (scrolled - start) / (end - start)));
}

/** Next drawn share: eases to the target, limits the speed, never goes back. */
export function advance(shown: number, target: number, ms: number): number {
  const left = target - shown;
  if (left <= 0) return shown;
  // The constant keeps the last few percent from trailing off.
  return shown + Math.min(left, (left * ms) / 100 + ms / 3000, ms / 900);
}

/** Length on screen. Connectors stretch, so getTotalLength() is not enough. */
function screenLength(strand: SVGPathElement): number {
  const scale = strand.getScreenCTM();
  if (!scale) return 0;
  const total = strand.getTotalLength();
  let length = 0;
  let last = strand.getPointAtLength(0);
  for (let step = 1; step <= 80; step++) {
    const point = strand.getPointAtLength((total * step) / 80);
    length += Math.hypot(
      (point.x - last.x) * scale.a,
      (point.y - last.y) * scale.d,
    );
    last = point;
  }
  return length;
}

/** Connectors draw along their curve as the page scrolls down, then stay. */
function drawPaths(): void {
  const pending = new Map<SVGElement, number>();
  for (const path of document.querySelectorAll<SVGElement>(
    '.path[data-motion]:not([data-variant="hero"])',
  )) {
    path.dataset.motion = 'ready';
    // Already scrolled past (reload or in-page link): keep it drawn.
    if (path.getBoundingClientRect().bottom < 0) continue;
    path.dataset.drawing = '';
    pending.set(path, 0);
  }
  if (!pending.size) return;

  let frame = 0;
  let last = 0;
  const update = (now: number) => {
    // Capped so a stalled frame cannot make the line jump.
    const ms = last ? Math.min(now - last, 50) : 16;
    const maxScroll = document.documentElement.scrollHeight - innerHeight;
    const targets = [...pending.keys()].map((path) => {
      const { top, bottom } = path.getBoundingClientRect();
      return drawnShare(top, bottom, innerHeight, scrollY, maxScroll);
    });
    let moving = false;
    [...pending].forEach(([path, shown], index) => {
      const share = advance(shown, targets[index], ms);
      if (share >= 1) {
        pending.delete(path);
        delete path.dataset.drawing;
        return;
      }
      moving ||= share < targets[index];
      pending.set(path, share);
      path.style.setProperty('--drawn', String(share));
    });
    last = moving ? now : 0;
    frame = moving ? requestAnimationFrame(update) : 0;
    if (!pending.size) {
      removeEventListener('scroll', schedule);
      removeEventListener('resize', schedule);
      sizes.disconnect();
    }
  };
  const schedule = () => {
    frame ||= requestAnimationFrame(update);
  };
  // Fires once at the start, then whenever a connector changes width: on
  // resize, and when the web font loads (prose widths are set in ch).
  const sizes = new ResizeObserver((entries) => {
    for (const { target } of entries)
      for (const strand of target.querySelectorAll<SVGPathElement>('.strand'))
        strand.style.setProperty('--length', `${screenLength(strand)}px`);
    schedule();
  });
  for (const path of pending.keys()) sizes.observe(path);
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
}

/** Children of [data-reveal] settle once; those arriving together stagger. */
function revealOnce(): void {
  const items = Array.from(
    document.querySelectorAll<HTMLElement>('[data-reveal] > *'),
  ).filter((item) => item.getBoundingClientRect().top >= innerHeight);
  if (!items.length) return;

  // Fires at the first visible pixel, so the starting offset is never seen.
  const observer = new IntersectionObserver((entries) => {
    entries
      .filter((entry) => entry.isIntersecting)
      .forEach(({ target }, index) => {
        const item = target as HTMLElement;
        item.style.setProperty('--reveal-order', String(index));
        item.dataset.seen = 'yes';
        observer.unobserve(item);
      });
  });
  for (const item of items) {
    item.dataset.seen = 'no';
    observer.observe(item);
  }
}

/** Use the image's reserved box until the browser settles the request. */
function markLoadingImages(): void {
  for (const image of document.images) {
    if (image.complete) continue;
    image.dataset.loading = '';
    const done = () => {
      delete image.dataset.loading;
      image.removeEventListener('load', done);
      image.removeEventListener('error', done);
    };
    image.addEventListener('load', done);
    image.addEventListener('error', done);
  }
}

/** Confirm a press with a ring, plus a short tick on touch. */
function confirmPress(event: MouseEvent): void {
  const button =
    event.target instanceof Element && event.target.closest('.button');
  if (
    !button ||
    button.getAttribute('aria-disabled') === 'true' ||
    matchMedia('(prefers-reduced-motion: reduce)').matches
  )
    return;

  // Never prevents or delays the click: links navigate, forms submit.
  button.animate(
    [
      { opacity: 1, outlineOffset: '0px' },
      { opacity: 0, outlineOffset: '10px' },
    ],
    { duration: 450, easing: 'ease-out', pseudoElement: '::after' },
  );
  if ((event as PointerEvent).pointerType === 'touch') navigator.vibrate?.(10);
}

/** The hero path drifts down a little slower than the page. */
function heroParallax(): void {
  const hero = document.querySelector<SVGElement>(
    '.path[data-motion][data-variant="hero"]',
  );
  if (!hero) return;

  let frame = 0;
  const update = () => {
    frame = 0;
    const progress = Math.min(1, Math.max(0, scrollY / innerHeight));
    hero.style.setProperty('--drift', progress.toFixed(3));
  };
  addEventListener(
    'scroll',
    () => {
      frame ||= requestAnimationFrame(update);
    },
    { passive: true },
  );
  update();
}

export function init(): void {
  document.addEventListener('click', confirmPress);
  markLoadingImages();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  heroParallax();
  drawPaths();
  revealOnce();
}
