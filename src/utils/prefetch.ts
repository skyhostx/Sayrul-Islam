const prefetchedUrls = new Set<string>();

/**
 * Prefetches an internal route HTML document so clicking opens instantaneously
 * even on browsers without Speculation Rules prerendering.
 */
export function prefetchRoute(path: string): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (!path || !path.startsWith('/')) return;

  const normalized = path.replace(/\/+$/, '') || '/';
  const current = window.location.pathname.replace(/\/+$/, '') || '/';
  if (normalized === current || prefetchedUrls.has(normalized)) return;

  prefetchedUrls.add(normalized);

  // Use native <link rel="prefetch"> when supported
  try {
    const link = document.createElement('link');
    link.rel = 'prefetch';
    link.as = 'document';
    link.href = normalized;
    document.head.appendChild(link);
  } catch {
    // Fallback to low-priority fetch to warm HTTP cache
    fetch(normalized, { priority: 'low' } as RequestInit).catch(() => {});
  }
}

/**
 * Attaches global hover/focus/touchstart prefetcher for all internal page links
 * and pre-warms key routes during browser idle time.
 */
export function initInstantNavigationPrefetch(): () => void {
  if (typeof window === 'undefined') return () => {};

  const handleIntent = (e: Event) => {
    const target = e.target;
    if (!(target instanceof Element)) return;
    const anchor = target.closest('a[href]') as HTMLAnchorElement | null;
    if (!anchor) return;

    const href = anchor.getAttribute('href');
    if (!href || !href.startsWith('/') || href.startsWith('//')) return;
    prefetchRoute(href);
  };

  document.addEventListener('pointerover', handleIntent, { passive: true });
  document.addEventListener('focusin', handleIntent, { passive: true });
  document.addEventListener('touchstart', handleIntent, { passive: true });

  // Warm primary routes during idle time after initial paint
  const warmRoutes = () => {
    ['/services', '/portfolio', '/about', '/contact', '/'].forEach((route) => {
      prefetchRoute(route);
    });
  };

  let idleId: number | null = null;
  let timeoutId: ReturnType<typeof setTimeout> | null = null;
  if (typeof window.requestIdleCallback === 'function') {
    idleId = window.requestIdleCallback(warmRoutes, { timeout: 1500 });
  } else {
    timeoutId = setTimeout(warmRoutes, 900);
  }

  return () => {
    document.removeEventListener('pointerover', handleIntent);
    document.removeEventListener('focusin', handleIntent);
    document.removeEventListener('touchstart', handleIntent);
    if (idleId !== null && typeof window.cancelIdleCallback === 'function') {
      window.cancelIdleCallback(idleId);
    }
    if (timeoutId !== null) {
      clearTimeout(timeoutId);
    }
  };
}
