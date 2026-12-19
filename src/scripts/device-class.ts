/**
 * Runtime device-class, OS, and input detector.
 * Sets data-device ("mobile" | "tablet" | "desktop"),
 * data-os ("ios" | "android" | "desktop"), and
 * data-input ("touch" | "pointer") on <html> so CSS can adapt
 * cleanly to iPhone/iOS, iPad/tablet, and desktop/large screens.
 */
export function applyDeviceAttributes(root: HTMLElement = document.documentElement): void {
  const ua = navigator.userAgent || '';
  const touchPoints = navigator.maxTouchPoints || 0;
  const isIOS =
    /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === 'MacIntel' && touchPoints > 1);
  const isAndroid = /Android/i.test(ua);

  const coarse =
    window.matchMedia('(pointer: coarse)').matches ||
    (touchPoints > 0 && !window.matchMedia('(pointer: fine)').matches);

  const width = window.innerWidth || root.clientWidth;
  let device: 'mobile' | 'tablet' | 'desktop';
  if (width < 768) {
    device = 'mobile';
  } else if (width < 1024 || (coarse && width <= 1366)) {
    // Includes iPads in landscape (1024-1366px with touch input).
    device = 'tablet';
  } else {
    device = 'desktop';
  }

  root.dataset.device = device;
  root.dataset.os = isIOS ? 'ios' : isAndroid ? 'android' : 'desktop';
  root.dataset.input = coarse ? 'touch' : 'pointer';
}

if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  applyDeviceAttributes();
  window.addEventListener('resize', () => applyDeviceAttributes(), {
    passive: true,
  });
  window.addEventListener('orientationchange', () => applyDeviceAttributes(), {
    passive: true,
  });
  window
    .matchMedia('(pointer: coarse)')
    .addEventListener('change', () => applyDeviceAttributes());
}
