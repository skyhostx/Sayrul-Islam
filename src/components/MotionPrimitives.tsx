import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useInView,
  Variants,
} from 'motion/react';

export const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Fixed top scroll-progress hairline driven by real-time scroll position.
 */
export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] origin-left z-[9997] pointer-events-none bg-gradient-to-r from-amber-500 via-yellow-300 to-emerald-400 shadow-[0_0_12px_rgba(245,158,11,0.75)]"
    />
  );
};

interface ParticleSpec {
  left: string;
  top: string;
  size: number;
  duration: number;
  delay: number;
  color: string;
}

const AMBIENT_PARTICLES: ParticleSpec[] = [
  { left: '8%', top: '18%', size: 4, duration: 7.5, delay: 0, color: 'bg-amber-400/50' },
  { left: '22%', top: '42%', size: 3, duration: 9.2, delay: 1.4, color: 'bg-sky-400/45' },
  { left: '36%', top: '12%', size: 5, duration: 8.4, delay: 0.8, color: 'bg-amber-300/40' },
  { left: '52%', top: '64%', size: 3, duration: 10.1, delay: 2.1, color: 'bg-emerald-400/45' },
  { left: '68%', top: '26%', size: 4, duration: 7.9, delay: 0.5, color: 'bg-amber-400/45' },
  { left: '82%', top: '52%', size: 5, duration: 9.6, delay: 1.7, color: 'bg-sky-400/40' },
  { left: '91%', top: '19%', size: 3, duration: 8.2, delay: 2.6, color: 'bg-amber-300/50' },
  { left: '15%', top: '78%', size: 4, duration: 10.8, delay: 1.1, color: 'bg-emerald-400/40' },
  { left: '44%', top: '86%', size: 3, duration: 8.9, delay: 0.3, color: 'bg-amber-400/40' },
  { left: '75%', top: '82%', size: 4, duration: 9.4, delay: 2.3, color: 'bg-sky-400/45' },
];

/**
 * Subtle continuous floating light motes & ambient aura visible even without scrolling.
 */
export const AmbientParticles: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-[1]"
    >
      {AMBIENT_PARTICLES.map((p, idx) => (
        <span
          key={idx}
          className={`absolute rounded-full blur-[0.5px] animate-particle ${p.color}`}
          style={{
            left: p.left,
            top: p.top,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
};

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  direction?: 'up' | 'down' | 'left' | 'right' | 'scale' | 'none';
  delay?: number;
  duration?: number;
  distance?: number;
  once?: boolean;
}

/**
 * Smooth scroll-triggered reveal wrapper.
 */
export const Reveal: React.FC<RevealProps> = ({
  children,
  className = '',
  direction = 'up',
  delay = 0,
  duration = 0.65,
  distance = 32,
  once = true,
}) => {
  const getInitial = () => {
    switch (direction) {
      case 'up':
        return { opacity: 0, y: distance };
      case 'down':
        return { opacity: 0, y: -distance };
      case 'left':
        return { opacity: 0, x: -distance };
      case 'right':
        return { opacity: 0, x: distance };
      case 'scale':
        return { opacity: 0, scale: 0.94 };
      case 'none':
        return { opacity: 0 };
    }
  };

  const getTarget = () => {
    switch (direction) {
      case 'up':
      case 'down':
        return { opacity: 1, y: 0 };
      case 'left':
      case 'right':
        return { opacity: 1, x: 0 };
      case 'scale':
        return { opacity: 1, scale: 1 };
      case 'none':
        return { opacity: 1 };
    }
  };

  return (
    <motion.div
      initial={getInitial()}
      whileInView={getTarget()}
      viewport={{ once, amount: 0.12 }}
      transition={{ duration, delay, ease: SMOOTH_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface StaggerContainerProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
  delayChildren?: number;
  once?: boolean;
}

/**
 * Scroll-triggered stagger container for grids and lists.
 */
export const StaggerContainer: React.FC<StaggerContainerProps> = ({
  children,
  className = '',
  staggerDelay = 0.08,
  delayChildren = 0.05,
  once = true,
}) => {
  const variants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: staggerDelay,
        delayChildren,
      },
    },
  };

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.1 }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface StaggerItemProps {
  children: React.ReactNode;
  className?: string;
  direction?: 'up' | 'left' | 'right' | 'scale';
  distance?: number;
}

export const StaggerItem: React.FC<StaggerItemProps> = ({
  children,
  className = '',
  direction = 'up',
  distance = 26,
}) => {
  const hiddenState =
    direction === 'left'
      ? { opacity: 0, x: -distance }
      : direction === 'right'
      ? { opacity: 0, x: distance }
      : direction === 'scale'
      ? { opacity: 0, scale: 0.92 }
      : { opacity: 0, y: distance };

  const visibleState =
    direction === 'left' || direction === 'right'
      ? { opacity: 1, x: 0 }
      : direction === 'scale'
      ? { opacity: 1, scale: 1 }
      : { opacity: 1, y: 0 };

  const itemVariants: Variants = {
    hidden: hiddenState,
    visible: {
      ...visibleState,
      transition: {
        duration: 0.58,
        ease: SMOOTH_EASE,
      },
    },
  };

  return (
    <motion.div variants={itemVariants} className={className}>
      {children}
    </motion.div>
  );
};

interface AnimatedCounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  padZero?: boolean;
  duration?: number;
  className?: string;
}

/**
 * Smooth numeric count-up triggered when scrolled into view.
 */
export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  value,
  prefix = '',
  suffix = '',
  decimals = 0,
  padZero = false,
  duration = 1.4,
  className = '',
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [displayValue, setDisplayValue] = useState<string>(() => {
    const base = decimals > 0 ? (0).toFixed(decimals) : padZero ? '00' : '0';
    return `${prefix}${base}${suffix}`;
  });

  useEffect(() => {
    if (!isInView) return;

    let rafId = 0;
    const startTime = performance.now();
    const durationMs = duration * 1000;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = value * eased;

      let formatted: string;
      if (decimals > 0) {
        formatted = current.toFixed(decimals);
      } else {
        const rounded = Math.round(current);
        formatted = padZero && rounded < 10 ? `0${rounded}` : `${rounded}`;
      }

      setDisplayValue(`${prefix}${formatted}${suffix}`);

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, value, prefix, suffix, decimals, padZero, duration]);

  return (
    <span ref={ref} className={className}>
      {displayValue}
    </span>
  );
};
