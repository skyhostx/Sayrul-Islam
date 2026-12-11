import React from 'react';
import { X, Check, ArrowRight, ArrowUpRight } from 'lucide-react';
import { ServiceItem, ProjectItem, BlogPost } from '../types';
import { PERSONAL_INFO } from '../data/portfolioData';

// --- SERVICE MODAL ---
interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onOrderService?: (service: ServiceItem) => void;
}

export const ServiceModal: React.FC<ServiceModalProps> = ({ service, onClose, onOrderService }) => {
  if (!service) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-lg bg-[#111114] border border-zinc-800 p-6 sm:p-8 shadow-2xl space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-md text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="space-y-2 pr-8">
          <div className="flex items-center gap-2.5 text-xs font-mono text-zinc-500">
            <span className="text-emerald-400">Service {service.number}</span>
            <span>&middot;</span>
            <span className="tabular-nums">{service.turnaroundTime}</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-heading font-bold text-zinc-50">
            {service.title}
          </h3>
          <p className="text-sm text-zinc-400 leading-relaxed">
            {service.fullDescription}
          </p>
        </div>

        {/* Deliverables */}
        <div className="pt-5 border-t border-zinc-800/80 space-y-3">
          <h4 className="text-xs font-mono text-zinc-500 uppercase tracking-wider">
            Deliverables &amp; Scope
          </h4>
          <ul className="space-y-2">
            {service.deliverables.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm text-zinc-200">
                <Check className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Stack & Fit */}
        <div className="pt-5 border-t border-zinc-800/80 grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
          <div className="space-y-1.5">
            <span className="font-mono text-zinc-500 uppercase tracking-wider block">
              Stack
            </span>
            <p className="font-mono text-zinc-300 leading-relaxed">
              {service.technologies.join(' · ')}
            </p>
          </div>
          <div className="space-y-1.5">
            <span className="font-mono text-zinc-500 uppercase tracking-wider block">
              Best suited for
            </span>
            <p className="text-zinc-300 leading-relaxed">{service.idealFor}</p>
          </div>
        </div>

        {/* Actions */}
        <div className="pt-5 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-3">
          <a
            href="/contact"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              if (onOrderService) {
                onOrderService(service);
              } else {
                onClose();
                window.location.assign('/contact');
              }
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-zinc-100 hover:bg-white text-zinc-950 font-semibold text-sm transition-colors"
          >
            <span>Order service / request quote</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <a
            href={`https://wa.me/8801788911722?text=Hi%20Sayrul,%20I%20would%20like%20to%20hire%20you%20for%20${encodeURIComponent(service.title)}.`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-md border border-zinc-800 hover:border-zinc-700 text-zinc-300 hover:text-white text-xs font-mono transition-colors"
          >
            <span>WhatsApp</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
};

// --- PROJECT CASE STUDY MODAL ---
interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onOrderSimilar?: (project: ProjectItem) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose, onOrderSimilar }) => {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-lg bg-[#111114] border border-zinc-800 p-6 sm:p-8 shadow-2xl space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-md bg-zinc-950/80 border border-zinc-800 text-zinc-400 hover:text-zinc-100 transition-colors z-20"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Clean Unobstructed Image */}
        <div className="aspect-[16/9] rounded-md overflow-hidden bg-zinc-950 border border-zinc-800">
          <img
            src={project.image}
            alt={project.title}
            decoding="async"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Metadata & Narrative */}
        <div className="space-y-2.5">
          <div className="text-xs font-mono text-zinc-500">
            {project.category} &middot; {project.client} &middot; {project.year}
          </div>
          <h3 className="text-2xl sm:text-3xl font-heading font-bold text-zinc-50">
            {project.title}
          </h3>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            {project.fullCaseStudy}
          </p>
        </div>

        {/* Inline Metrics Strip */}
        <div className="grid grid-cols-3 gap-4 py-4 border-y border-zinc-800/80">
          {project.metrics.map((m, idx) => (
            <div key={idx}>
              <div className="text-lg sm:text-xl font-mono font-semibold text-zinc-100 tabular-nums">
                {m.value}
              </div>
              <div className="text-[11px] text-zinc-500 mt-0.5">
                {m.label}
              </div>
            </div>
          ))}
        </div>

        {/* Stack */}
        <div className="space-y-1.5">
          <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider block">
            Architecture &amp; Stack
          </span>
          <p className="text-xs sm:text-sm font-mono text-zinc-300">
            {project.techStack.join(' · ')}
          </p>
        </div>

        {/* Bottom Actions */}
        <div className="pt-5 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-3">
          <a
            href="/contact"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              if (onOrderSimilar) {
                onOrderSimilar(project);
              } else {
                onClose();
                window.location.assign('/contact');
              }
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-zinc-100 hover:bg-white text-zinc-950 font-semibold text-sm transition-colors"
          >
            <span>Build something similar</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <a
            href={`https://wa.me/8801788911722?text=Hi%20Sayrul,%20I%20saw%20the%20case%20study%20for%20"${encodeURIComponent(project.title)}".%20Can%20we%20discuss%20a%20similar%20project?`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-md border border-zinc-800 hover:border-zinc-700 text-zinc-300 hover:text-white text-xs font-mono transition-colors"
          >
            <span>Discuss on WhatsApp</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
};

// Helper to cleanly render headings, paragraphs, lists, and fenced code blocks in BlogModal
function renderArticleContent(content: string) {
  const segments = content.trim().split(/(```[\s\S]*?```)/g);

  return segments.map((segment, segIdx) => {
    if (segment.startsWith('```') && segment.endsWith('```')) {
      const firstNewline = segment.indexOf('\n');
      const lang = firstNewline !== -1 ? segment.slice(3, firstNewline).trim() : 'code';
      const code = firstNewline !== -1 ? segment.slice(firstNewline + 1, -3).trim() : segment.slice(3, -3).trim();

      return (
        <div
          key={`code-${segIdx}`}
          className="my-5 rounded-md overflow-hidden border border-zinc-800 bg-[#09090B]"
        >
          <div className="px-3.5 py-2 border-b border-zinc-800/80 flex items-center justify-between text-[11px] font-mono text-zinc-500">
            <span>{lang || 'snippet'}</span>
          </div>
          <pre className="p-4 overflow-x-auto text-xs leading-relaxed font-mono text-zinc-200">
            <code>{code}</code>
          </pre>
        </div>
      );
    }

    const blocks = segment
      .trim()
      .split(/\n\n+/)
      .filter(Boolean);

    return blocks.map((block, bIdx) => {
      const trimmed = block.trim();
      if (trimmed.startsWith('### ')) {
        return (
          <h4 key={`${segIdx}-${bIdx}`} className="text-base sm:text-lg font-heading font-semibold text-zinc-100 pt-3">
            {trimmed.replace(/^###\s+/, '')}
          </h4>
        );
      }
      if (trimmed.startsWith('## ')) {
        return (
          <h3 key={`${segIdx}-${bIdx}`} className="text-lg sm:text-xl font-heading font-bold text-zinc-50 pt-4">
            {trimmed.replace(/^##\s+/, '')}
          </h3>
        );
      }

      const lines = trimmed.split('\n');
      const isBulletList = lines.every((l) => /^(-|\d+\.)\s+/.test(l.trim()));
      if (isBulletList) {
        return (
          <ul key={`${segIdx}-${bIdx}`} className="space-y-1.5 pl-4 list-disc text-sm text-zinc-300 leading-relaxed">
            {lines.map((line, lIdx) => (
              <li key={lIdx}>{line.trim().replace(/^(-|\d+\.)\s+/, '').replace(/\*\*/g, '')}</li>
            ))}
          </ul>
        );
      }

      return (
        <p key={`${segIdx}-${bIdx}`} className="text-sm sm:text-[15px] text-zinc-300 leading-relaxed">
          {trimmed.replace(/\*\*/g, '')}
        </p>
      );
    });
  });
}

// --- BLOG ARTICLE MODAL ---
interface BlogModalProps {
  article: BlogPost | null;
  onClose: () => void;
}

export const BlogModal: React.FC<BlogModalProps> = ({ article, onClose }) => {
  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-lg bg-[#111114] border border-zinc-800 p-6 sm:p-10 shadow-2xl space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-md text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 transition-colors"
          aria-label="Close article"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="space-y-3 pr-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-zinc-500">
            <span className="text-emerald-400">{article.category}</span>
            <span>&middot;</span>
            <span>{article.date}</span>
            <span>&middot;</span>
            <span>{article.readTime}</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-heading font-bold text-zinc-50 leading-tight">
            {article.title}
          </h2>

          <div className="text-xs font-mono text-zinc-400 pt-1">
            By {article.author.name} &middot; {article.author.role}
          </div>
        </div>

        {/* Summary & Parsed Technical Content */}
        <div className="pt-5 border-t border-zinc-800/80 space-y-4">
          <p className="text-sm sm:text-base text-zinc-200 leading-relaxed pb-4 border-b border-zinc-800/60">
            {article.excerpt}
          </p>

          <div className="space-y-3">
            {renderArticleContent(article.content)}
          </div>
        </div>

        {/* Unboxed Tags */}
        <div className="pt-4 border-t border-zinc-800/80 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-zinc-500">
          {article.tags.map((tag) => (
            <span key={tag}>#{tag}</span>
          ))}
        </div>

        {/* Quiet Consult Footer */}
        <div className="pt-5 border-t border-zinc-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="text-xs text-zinc-400">
            Need help implementing these optimizations on your stack?
          </div>
          <a
            href={PERSONAL_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-zinc-100 hover:bg-white text-zinc-950 font-semibold text-xs transition-colors"
          >
            <span>Discuss on WhatsApp</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
};
