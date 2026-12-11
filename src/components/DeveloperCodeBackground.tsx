import React, { useEffect, useRef } from 'react';

interface CodeToken {
  text: string;
  tone?: 'kw' | 'fn' | 'str' | 'type' | 'num' | 'comment' | 'op' | 'plain';
}

interface CodeLine {
  num: string;
  tokens: CodeToken[];
}

const TONE_CLASS: Record<NonNullable<CodeToken['tone']>, string> = {
  kw: 'text-sky-400',
  fn: 'text-amber-300',
  str: 'text-emerald-400',
  type: 'text-violet-300',
  num: 'text-orange-300',
  comment: 'text-slate-500 italic',
  op: 'text-slate-400',
  plain: 'text-slate-300',
};

const COL_ONE_LINES: CodeLine[] = [
  { num: '01', tokens: [{ text: '// sayrulislam.com — Full-Stack Architecture', tone: 'comment' }] },
  { num: '02', tokens: [{ text: 'import', tone: 'kw' }, { text: ' { useEffect, useMemo } ', tone: 'plain' }, { text: 'from', tone: 'kw' }, { text: " 'react'", tone: 'str' }, { text: ';', tone: 'op' }] },
  { num: '03', tokens: [{ text: 'import', tone: 'kw' }, { text: ' type ', tone: 'kw' }, { text: '{ DeveloperProfile, StackConfig }', tone: 'type' }, { text: ' from', tone: 'kw' }, { text: " './types'", tone: 'str' }, { text: ';', tone: 'op' }] },
  { num: '04', tokens: [] },
  { num: '05', tokens: [{ text: 'export const', tone: 'kw' }, { text: ' ENGINEER', tone: 'fn' }, { text: ': ', tone: 'op' }, { text: 'DeveloperProfile', tone: 'type' }, { text: ' = {', tone: 'op' }] },
  { num: '06', tokens: [{ text: '  name: ', tone: 'plain' }, { text: '"Sayrul Islam"', tone: 'str' }, { text: ',', tone: 'op' }] },
  { num: '07', tokens: [{ text: '  role: ', tone: 'plain' }, { text: '"Full Stack Web Developer"', tone: 'str' }, { text: ',', tone: 'op' }] },
  { num: '08', tokens: [{ text: '  experienceYears: ', tone: 'plain' }, { text: '6', tone: 'num' }, { text: ',', tone: 'op' }] },
  { num: '09', tokens: [{ text: '  projectsShipped: ', tone: 'plain' }, { text: '180', tone: 'num' }, { text: ',', tone: 'op' }] },
  { num: '10', tokens: [{ text: '  lighthouseTarget: ', tone: 'plain' }, { text: '98', tone: 'num' }, { text: ',', tone: 'op' }] },
  { num: '11', tokens: [{ text: '  coreStack: [', tone: 'plain' }, { text: '"React"', tone: 'str' }, { text: ', ', tone: 'op' }, { text: '"TypeScript"', tone: 'str' }, { text: ', ', tone: 'op' }, { text: '"PHP 8.2"', tone: 'str' }, { text: ', ', tone: 'op' }, { text: '"Next.js"', tone: 'str' }, { text: '],', tone: 'op' }] },
  { num: '12', tokens: [{ text: '};', tone: 'op' }] },
  { num: '13', tokens: [] },
  { num: '14', tokens: [{ text: 'export async function', tone: 'kw' }, { text: ' optimizeCoreWebVitals', tone: 'fn' }, { text: '(cfg: ', tone: 'op' }, { text: 'StackConfig', tone: 'type' }, { text: ') {', tone: 'op' }] },
  { num: '15', tokens: [{ text: '  const', tone: 'kw' }, { text: ' lcpMs = ', tone: 'plain' }, { text: 'await', tone: 'kw' }, { text: ' measureLCP', tone: 'fn' }, { text: '(cfg.entryUrl);', tone: 'plain' }] },
  { num: '16', tokens: [{ text: '  if', tone: 'kw' }, { text: ' (lcpMs > ', tone: 'plain' }, { text: '900', tone: 'num' }, { text: ') {', tone: 'op' }] },
  { num: '17', tokens: [{ text: '    await', tone: 'kw' }, { text: ' preloadHeroWebP', tone: 'fn' }, { text: '({ priority: ', tone: 'op' }, { text: '"high"', tone: 'str' }, { text: ' });', tone: 'op' }] },
  { num: '18', tokens: [{ text: '    enableEdgeCache', tone: 'fn' }, { text: '({ ttl: ', tone: 'op' }, { text: '86400', tone: 'num' }, { text: ', staleWhileRevalidate: ', tone: 'plain' }, { text: 'true', tone: 'kw' }, { text: ' });', tone: 'op' }] },
  { num: '19', tokens: [{ text: '  }', tone: 'op' }] },
  { num: '20', tokens: [{ text: '  return', tone: 'kw' }, { text: ' { status: ', tone: 'op' }, { text: '"optimal"', tone: 'str' }, { text: ', lcpMs, score: ', tone: 'plain' }, { text: '99', tone: 'num' }, { text: ' };', tone: 'op' }] },
  { num: '21', tokens: [{ text: '}', tone: 'op' }] },
  { num: '22', tokens: [] },
  { num: '23', tokens: [{ text: '// Speculation Rules + Zero-Latency Route Prefetch', tone: 'comment' }] },
  { num: '24', tokens: [{ text: 'const', tone: 'kw' }, { text: ' ROUTES = [', tone: 'plain' }, { text: '"/"', tone: 'str' }, { text: ', ', tone: 'op' }, { text: '"/services"', tone: 'str' }, { text: ', ', tone: 'op' }, { text: '"/portfolio"', tone: 'str' }, { text: ', ', tone: 'op' }, { text: '"/about"', tone: 'str' }, { text: ', ', tone: 'op' }, { text: '"/contact"', tone: 'str' }, { text: '] as const;', tone: 'kw' }] },
  { num: '25', tokens: [{ text: 'ROUTES.', tone: 'plain' }, { text: 'forEach', tone: 'fn' }, { text: '((path) => ', tone: 'op' }, { text: 'prefetchDocument', tone: 'fn' }, { text: '(path));', tone: 'plain' }] },
];

const COL_TWO_LINES: CodeLine[] = [
  { num: '01', tokens: [{ text: '// server/api/orders.ts — Production Checkout Pipeline', tone: 'comment' }] },
  { num: '02', tokens: [{ text: 'import', tone: 'kw' }, { text: ' express ', tone: 'plain' }, { text: 'from', tone: 'kw' }, { text: " 'express'", tone: 'str' }, { text: ';', tone: 'op' }] },
  { num: '03', tokens: [{ text: 'import', tone: 'kw' }, { text: ' { verifyPayload, dispatchSummary } ', tone: 'plain' }, { text: 'from', tone: 'kw' }, { text: " './mailer'", tone: 'str' }, { text: ';', tone: 'op' }] },
  { num: '04', tokens: [] },
  { num: '05', tokens: [{ text: 'const', tone: 'kw' }, { text: ' router = express.', tone: 'plain' }, { text: 'Router', tone: 'fn' }, { text: '();', tone: 'op' }] },
  { num: '06', tokens: [] },
  { num: '07', tokens: [{ text: 'router.', tone: 'plain' }, { text: 'post', tone: 'fn' }, { text: '(', tone: 'op' }, { text: '"/v1/orders/submit"', tone: 'str' }, { text: ', ', tone: 'op' }, { text: 'async', tone: 'kw' }, { text: ' (req, res) => {', tone: 'op' }] },
  { num: '08', tokens: [{ text: '  const', tone: 'kw' }, { text: ' order = ', tone: 'plain' }, { text: 'verifyPayload', tone: 'fn' }, { text: '(req.body);', tone: 'plain' }] },
  { num: '09', tokens: [{ text: '  const', tone: 'kw' }, { text: ' receipt = ', tone: 'plain' }, { text: 'await', tone: 'kw' }, { text: ' dispatchSummary', tone: 'fn' }, { text: '({', tone: 'op' }] },
  { num: '10', tokens: [{ text: '    orderId: order.id,', tone: 'plain' }] },
  { num: '11', tokens: [{ text: '    website: ', tone: 'plain' }, { text: '"sayrulislam.com"', tone: 'str' }, { text: ',', tone: 'op' }] },
  { num: '12', tokens: [{ text: '    currency: ', tone: 'plain' }, { text: '"USD"', tone: 'str' }, { text: ',', tone: 'op' }] },
  { num: '13', tokens: [{ text: '    verified: ', tone: 'plain' }, { text: 'true', tone: 'kw' }, { text: ',', tone: 'op' }] },
  { num: '14', tokens: [{ text: '  });', tone: 'op' }] },
  { num: '15', tokens: [{ text: '  return', tone: 'kw' }, { text: ' res.', tone: 'plain' }, { text: 'status', tone: 'fn' }, { text: '(', tone: 'op' }, { text: '201', tone: 'num' }, { text: ').', tone: 'op' }, { text: 'json', tone: 'fn' }, { text: '({ ok: ', tone: 'op' }, { text: 'true', tone: 'kw' }, { text: ', receipt });', tone: 'plain' }] },
  { num: '16', tokens: [{ text: '});', tone: 'op' }] },
  { num: '17', tokens: [] },
  { num: '18', tokens: [{ text: '-- PostgreSQL / MySQL Indexed Analytics Query', tone: 'comment' }] },
  { num: '19', tokens: [{ text: 'SELECT', tone: 'kw' }, { text: ' p.slug, p.conversion_lift, p.lcp_ms', tone: 'plain' }] },
  { num: '20', tokens: [{ text: 'FROM', tone: 'kw' }, { text: ' production_deployments p', tone: 'plain' }] },
  { num: '21', tokens: [{ text: 'WHERE', tone: 'kw' }, { text: ' p.status = ', tone: 'plain' }, { text: "'live'", tone: 'str' }, { text: ' AND ', tone: 'kw' }, { text: 'p.pagespeed >= ', tone: 'plain' }, { text: '95', tone: 'num' }] },
  { num: '22', tokens: [{ text: 'ORDER BY', tone: 'kw' }, { text: ' p.launched_at ', tone: 'plain' }, { text: 'DESC', tone: 'kw' }, { text: ' LIMIT ', tone: 'kw' }, { text: '12', tone: 'num' }, { text: ';', tone: 'op' }] },
  { num: '23', tokens: [] },
  { num: '24', tokens: [{ text: '// Build Output: dist/assets/index.js — gzip 58.2 kB', tone: 'comment' }] },
  { num: '25', tokens: [{ text: 'export default', tone: 'kw' }, { text: ' router;', tone: 'plain' }] },
];

const COL_THREE_LINES: CodeLine[] = [
  { num: '01', tokens: [{ text: '<?php', tone: 'kw' }] },
  { num: '02', tokens: [{ text: 'declare', tone: 'kw' }, { text: '(strict_types=', tone: 'op' }, { text: '1', tone: 'num' }, { text: ');', tone: 'op' }] },
  { num: '03', tokens: [{ text: '// Custom WooCommerce & High-Speed WordPress Engine', tone: 'comment' }] },
  { num: '04', tokens: [{ text: 'namespace', tone: 'kw' }, { text: ' Sayrul\\Commerce\\Performance;', tone: 'type' }] },
  { num: '05', tokens: [] },
  { num: '06', tokens: [{ text: 'final class', tone: 'kw' }, { text: ' CheckoutAccelerator', tone: 'fn' }, { text: ' {', tone: 'op' }] },
  { num: '07', tokens: [{ text: '  public static function', tone: 'kw' }, { text: ' boot', tone: 'fn' }, { text: '(): ', tone: 'op' }, { text: 'void', tone: 'type' }, { text: ' {', tone: 'op' }] },
  { num: '08', tokens: [{ text: '    add_filter', tone: 'fn' }, { text: '(', tone: 'op' }, { text: "'script_loader_tag'", tone: 'str' }, { text: ', [', tone: 'op' }, { text: 'self', tone: 'kw' }, { text: '::class, ', tone: 'op' }, { text: "'deferAssets'", tone: 'str' }, { text: '], ', tone: 'op' }, { text: '10', tone: 'num' }, { text: ', ', tone: 'op' }, { text: '3', tone: 'num' }, { text: ');', tone: 'op' }] },
  { num: '09', tokens: [{ text: '    add_action', tone: 'fn' }, { text: '(', tone: 'op' }, { text: "'rest_api_init'", tone: 'str' }, { text: ', [', tone: 'op' }, { text: 'self', tone: 'kw' }, { text: '::class, ', tone: 'op' }, { text: "'registerRoutes'", tone: 'str' }, { text: ']);', tone: 'op' }] },
  { num: '10', tokens: [{ text: '  }', tone: 'op' }] },
  { num: '11', tokens: [] },
  { num: '12', tokens: [{ text: '  public static function', tone: 'kw' }, { text: ' calculateQuote', tone: 'fn' }, { text: '(', tone: 'op' }, { text: 'array', tone: 'type' }, { text: ' $scope): ', tone: 'op' }, { text: 'array', tone: 'type' }, { text: ' {', tone: 'op' }] },
  { num: '13', tokens: [{ text: '    $base = $scope[', tone: 'plain' }, { text: "'type'", tone: 'str' }, { text: '] === ', tone: 'op' }, { text: "'ecommerce'", tone: 'str' }, { text: ' ? ', tone: 'op' }, { text: '750', tone: 'num' }, { text: ' : ', tone: 'op' }, { text: '480', tone: 'num' }, { text: ';', tone: 'op' }] },
  { num: '14', tokens: [{ text: '    $pages = ', tone: 'plain' }, { text: 'max', tone: 'fn' }, { text: '(', tone: 'op' }, { text: '1', tone: 'num' }, { text: ', (int) ($scope[', tone: 'op' }, { text: "'pages'", tone: 'str' }, { text: '] ?? ', tone: 'op' }, { text: '5', tone: 'num' }, { text: '));', tone: 'op' }] },
  { num: '15', tokens: [{ text: '    return', tone: 'kw' }, { text: ' [', tone: 'op' }, { text: "'total_usd'", tone: 'str' }, { text: ' => $base + ($pages * ', tone: 'plain' }, { text: '45', tone: 'num' }, { text: ')];', tone: 'op' }] },
  { num: '16', tokens: [{ text: '  }', tone: 'op' }] },
  { num: '17', tokens: [{ text: '}', tone: 'op' }] },
  { num: '18', tokens: [] },
  { num: '19', tokens: [{ text: '$ git commit -m "feat: sub-second full-stack delivery"', tone: 'comment' }] },
  { num: '20', tokens: [{ text: '$ npm run build && deploy --target=production', tone: 'comment' }] },
  { num: '21', tokens: [{ text: '✓ TypeScript strict check passed (0 errors)', tone: 'str' }] },
  { num: '22', tokens: [{ text: '✓ Lighthouse Performance: 99 / SEO: 100 / Best Practices: 100', tone: 'str' }] },
  { num: '23', tokens: [] },
  { num: '24', tokens: [{ text: 'CheckoutAccelerator::', tone: 'type' }, { text: 'boot', tone: 'fn' }, { text: '();', tone: 'op' }] },
  { num: '25', tokens: [{ text: '?>', tone: 'kw' }] },
];

const CodeColumn: React.FC<{ lines: CodeLine[]; className?: string; driftClass?: string }> = ({
  lines,
  className = '',
  driftClass = 'code-bg-drift-slow',
}) => {
  const doubled = [...lines, ...lines];

  return (
    <div className={`overflow-hidden ${className}`}>
      <div className={`font-mono text-[11px] sm:text-[12px] leading-[1.9] whitespace-pre ${driftClass}`}>
        {doubled.map((line, index) => (
          <div key={`${line.num}-${index}`} className="flex items-start gap-3 px-2">
            <span className="w-5 text-right text-slate-600/80 select-none shrink-0 tabular-nums">
              {line.num}
            </span>
            <span className="truncate">
              {line.tokens.length === 0 ? (
                '\u00A0'
              ) : (
                line.tokens.map((tok, tIdx) => (
                  <span key={tIdx} className={TONE_CLASS[tok.tone || 'plain']}>
                    {tok.text}
                  </span>
                ))
              )}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export const DeveloperCodeBackground: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isFinePointer = window.matchMedia('(pointer: fine) and (hover: hover)').matches;
    if (!isFinePointer) return;

    const el = containerRef.current;
    if (!el) return;

    let rafId: number | null = null;
    let nextX = 50;
    let nextY = 30;

    const flush = () => {
      el.style.setProperty('--code-spot-x', `${nextX}%`);
      el.style.setProperty('--code-spot-y', `${nextY}%`);
      rafId = null;
    };

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      nextX = Math.round((e.clientX / window.innerWidth) * 100);
      nextY = Math.round((e.clientY / window.innerHeight) * 100);
      if (rafId === null) {
        rafId = window.requestAnimationFrame(flush);
      }
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handleMove);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none select-none overflow-hidden bg-[#070B14]"
      style={
        {
          '--code-spot-x': '50%',
          '--code-spot-y': '28%',
        } as React.CSSProperties
      }
    >
      {/* Subtle IDE Grid Lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.04)_1px,transparent_1px)] bg-[size:3.5rem_3.5rem]" />

      {/* Base Faded Syntax-Highlighted Source Code Layer */}
      <div className="absolute inset-0 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 px-3 sm:px-6 pt-4 opacity-[0.22]">
        <CodeColumn lines={COL_ONE_LINES} driftClass="code-bg-drift-slow" />
        <CodeColumn lines={COL_TWO_LINES} className="hidden md:block" driftClass="code-bg-drift-reverse" />
        <CodeColumn lines={COL_THREE_LINES} className="hidden xl:block" driftClass="code-bg-drift-slow" />
      </div>

      {/* Interactive Cursor-Follow Soft Code Highlight Layer */}
      <div
        className="absolute inset-0 hidden md:grid grid-cols-2 xl:grid-cols-3 gap-6 px-6 pt-4 opacity-[0.42] transition-opacity duration-300"
        style={{
          WebkitMaskImage:
            'radial-gradient(360px circle at var(--code-spot-x) var(--code-spot-y), rgba(0,0,0,1) 0%, rgba(0,0,0,0.45) 45%, rgba(0,0,0,0) 78%)',
          maskImage:
            'radial-gradient(360px circle at var(--code-spot-x) var(--code-spot-y), rgba(0,0,0,1) 0%, rgba(0,0,0,0.45) 45%, rgba(0,0,0,0) 78%)',
        }}
      >
        <CodeColumn lines={COL_ONE_LINES} driftClass="code-bg-drift-slow" />
        <CodeColumn lines={COL_TWO_LINES} driftClass="code-bg-drift-reverse" />
        <CodeColumn lines={COL_THREE_LINES} className="hidden xl:block" driftClass="code-bg-drift-slow" />
      </div>

      {/* Soft Radial Depth Vignette so foreground text stays effortless to read */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 70% at 50% 35%, rgba(9, 13, 22, 0.25) 0%, rgba(7, 11, 20, 0.72) 100%)',
        }}
      />
    </div>
  );
};
