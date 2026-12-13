import React, { useEffect, useRef } from 'react';

type CursorVariant = 'default' | 'pointer' | 'text';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], select, summary, label[for], input[type="submit"], input[type="button"], input[type="range"], input[type="checkbox"], input[type="radio"], .cursor-pointer';

const TEXT_SELECTOR =
  'input[type="text"], input[type="email"], input[type="tel"], input[type="number"], input[type="search"], input[type="url"], input[type="password"], textarea, [contenteditable="true"]';

export const CustomCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const rippleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const isFinePointer = window.matchMedia('(pointer: fine) and (hover: hover)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReducedMotion) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let isVisible = false;
    let isPressed = false;
    let variant: CursorVariant = 'default';
    let rafId: number | null = null;
    let rippleTimeout: number | null = null;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const ripple = rippleRef.current;

    if (!dot || !ring) return;

    const applyVariantStyles = () => {
      ring.dataset.variant = variant;
      ring.dataset.pressed = isPressed ? 'true' : 'false';
      dot.dataset.variant = variant;
      dot.dataset.pressed = isPressed ? 'true' : 'false';
    };

    const showCursor = () => {
      if (!isVisible) {
        isVisible = true;
        document.documentElement.classList.add('custom-cursor-active');
        dot.style.opacity = '1';
        ring.style.opacity = '1';
      }
    };

    const hideCursor = () => {
      if (isVisible) {
        isVisible = false;
        document.documentElement.classList.remove('custom-cursor-active');
        dot.style.opacity = '0';
        ring.style.opacity = '0';
      }
    };

    const detectVariant = (target: EventTarget | null): CursorVariant => {
      if (!(target instanceof Element)) return 'default';
      if (target.closest(TEXT_SELECTOR)) return 'text';
      if (target.closest(INTERACTIVE_SELECTOR)) return 'pointer';
      return 'default';
    };

    const tick = () => {
      const ringEase = 0.28;
      ringX += (mouseX - ringX) * ringEase;
      ringY += (mouseY - ringY) * ringEase;

      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;

      const dx = Math.abs(mouseX - ringX);
      const dy = Math.abs(mouseY - ringY);
      if (dx > 0.15 || dy > 0.15) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        ringX = mouseX;
        ringY = mouseY;
        ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
        rafId = null;
      }
    };

    const scheduleTick = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') {
        hideCursor();
        return;
      }

      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!isVisible) {
        ringX = mouseX;
        ringY = mouseY;
        ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }

      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;

      const nextVariant = detectVariant(e.target);
      if (nextVariant !== variant) {
        variant = nextVariant;
        applyVariantStyles();
      }

      showCursor();
      scheduleTick();
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      isPressed = true;
      applyVariantStyles();

      if (ripple) {
        ripple.style.left = `${e.clientX}px`;
        ripple.style.top = `${e.clientY}px`;
        ripple.classList.remove('cursor-ripple-burst');
        void ripple.offsetWidth;
        ripple.classList.add('cursor-ripple-burst');

        if (rippleTimeout !== null) {
          window.clearTimeout(rippleTimeout);
        }
        rippleTimeout = window.setTimeout(() => {
          ripple.classList.remove('cursor-ripple-burst');
        }, 360);
      }
    };

    const handlePointerUp = () => {
      isPressed = false;
      applyVariantStyles();
    };

    const handleMouseLeave = (e: MouseEvent) => {
      if (!e.relatedTarget) {
        hideCursor();
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    document.addEventListener('mouseout', handleMouseLeave, { passive: true });
    window.addEventListener('blur', hideCursor, { passive: true });

    return () => {
      document.documentElement.classList.remove('custom-cursor-active');
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      document.removeEventListener('mouseout', handleMouseLeave);
      window.removeEventListener('blur', hideCursor);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (rippleTimeout !== null) window.clearTimeout(rippleTimeout);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      <div
        ref={ringRef}
        data-variant="default"
        data-pressed="false"
        className="custom-cursor-ring"
        style={{ opacity: 0 }}
      />
      <div
        ref={dotRef}
        data-variant="default"
        data-pressed="false"
        className="custom-cursor-dot"
        style={{ opacity: 0 }}
      />
      <div
        ref={rippleRef}
        className="custom-cursor-ripple"
      />
    </div>
  );
};
