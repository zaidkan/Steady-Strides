/**
 * Progressive motion. Every base state in CSS is the finished state, so with
 * no JS, reduced motion, or print the page is complete and still.
 */

/** Share of a connector to draw. Never less than it already has. */
export function drawnShare(
  previous: number,
  top: number,
  height: number,
  viewport: number,
): number {
  const share = (viewport - top) / (0.65 * (viewport + height));
  return Math.max(previous, Math.min(1, Math.max(0, share)));
}

/** Connectors below the fold draw as they are scrolled to, then stay. */
function drawPaths(): void {
  const pending = new Map<SVGElement, number>();
  for (const path of document.querySelectorAll<SVGElement>(
    '.path[data-motion]:not([data-variant="hero"])',
  )) {
    // Anything already on screen (or passed) keeps its drawn base state.
    if (path.getBoundingClientRect().top < innerHeight) continue;
    path.dataset.drawing = '';
    pending.set(path, 0);
  }
  if (!pending.size) return;

  let frame = 0;
  const update = () => {
    frame = 0;
    const atEnd =
      scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    for (const [path, previous] of pending) {
      const { top, height } = path.getBoundingClientRect();
      const share = atEnd ? 1 : drawnShare(previous, top, height, innerHeight);
      path.style.setProperty('--undrawn', String(1 - share));
      pending.set(path, share);
      if (share < 1) continue;
      pending.delete(path);
      delete path.dataset.drawing;
    }
    if (!pending.size) {
      removeEventListener('scroll', schedule);
      removeEventListener('resize', schedule);
    }
  };
  const schedule = () => {
    frame ||= requestAnimationFrame(update);
  };
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  update();
}

/** Children of [data-reveal] settle once; those arriving together stagger. */
function revealOnce(): void {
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
  for (const item of document.querySelectorAll<HTMLElement>(
    '[data-reveal] > *',
  )) {
    if (item.getBoundingClientRect().top < innerHeight) continue;
    item.dataset.seen = 'no';
    observer.observe(item);
  }
}

/** Placeholder only while a photo is really still loading. */
function markLoadingImages(): void {
  for (const image of document.querySelectorAll<HTMLImageElement>(
    '.responsive-image img',
  )) {
    if (image.complete) continue;
    image.dataset.loading = '';
    const done = () => delete image.dataset.loading;
    image.addEventListener('load', done, { once: true });
    image.addEventListener('error', done, { once: true });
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

export function init(): void {
  document.addEventListener('click', confirmPress);
  markLoadingImages();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  drawPaths();
  revealOnce();
}
