import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Logo } from './Logo';
import { PageRoute } from '../types';

interface NavbarProps {
  activePage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onOpenContactModal?: () => void;
  onOpenEstimator?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  onNavigate,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { name: string; page: PageRoute; href: string }[] = [
    { name: 'Home', page: 'home', href: '/' },
    { name: 'Services', page: 'services', href: '/services' },
    { name: 'Portfolio', page: 'portfolio', href: '/portfolio' },
    { name: 'About', page: 'about', href: '/about' },
    { name: 'Contact', page: 'contact', href: '/contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent, page: PageRoute) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#09090B]/92 backdrop-blur-md border-b border-zinc-800/80'
          : 'bg-[#09090B]/80 backdrop-blur-sm border-b border-zinc-900'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Zone 1: Brand Identity */}
        <a
          href="/"
          id="nav-logo"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="flex items-center focus:outline-none shrink-0"
        >
          <Logo size="md" variant="light" />
        </a>

        {/* Zone 2: Primary Navigation (Clean text links, zero pill boxes) */}
        <nav id="desktop-nav" aria-label="Main navigation" className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => {
            const isActive = activePage === link.page;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.page)}
                className={`relative py-1 text-sm whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-zinc-50 font-medium'
                    : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                {link.name}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-zinc-100"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single High-Contrast Action */}
        <div className="hidden md:flex items-center shrink-0">
          <a
            href="/contact"
            id="nav-cta-btn"
            onClick={(e) => handleLinkClick(e, 'contact')}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-md bg-zinc-100 text-zinc-950 hover:bg-white transition-colors whitespace-nowrap shrink-0"
          >
            <span>Start a project</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          id="mobile-menu-toggle"
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-zinc-400 hover:text-zinc-50 rounded-md hover:bg-zinc-900 focus:outline-none"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu-drawer"
          className="md:hidden bg-[#09090B] border-b border-zinc-800 px-4 pt-3 pb-5 space-y-4"
        >
          <div className="divide-y divide-zinc-900">
            {navLinks.map((link) => {
              const isActive = activePage === link.page;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.page)}
                  className={`block py-3 text-sm transition-colors ${
                    isActive
                      ? 'text-zinc-50 font-semibold'
                      : 'text-zinc-400 hover:text-zinc-100'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </div>

          <div className="pt-2 border-t border-zinc-800 flex flex-col gap-2.5">
            <a
              href="/contact"
              onClick={(e) => handleLinkClick(e, 'contact')}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-zinc-100 text-zinc-950 text-sm font-semibold"
            >
              <span>Start a project</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-md border border-zinc-800 text-zinc-300 text-xs font-mono"
            >
              WhatsApp {PERSONAL_INFO.whatsappDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
