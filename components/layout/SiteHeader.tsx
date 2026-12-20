'use client';

import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import { useLanguage } from '@/context/LanguageContext';

interface SiteHeaderProps {
  onNavigateSection: (id: string) => void;
  onJumpToTop: () => void;
  onOpenFloorPlans: () => void;
}

export function SiteHeader({
  onNavigateSection,
  onJumpToTop,
  onOpenFloorPlans,
}: SiteHeaderProps) {
  const { locale, setLocale, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#162447]/92 backdrop-blur-md border-b border-white/12 shadow-sm'
            : 'bg-gradient-to-b from-[#162447]/70 via-[#162447]/35 to-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 h-16 sm:h-[74px] flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#hero-ride"
            onClick={(e) => {
              e.preventDefault();
              onJumpToTop();
            }}
            className="font-serif-display text-xl sm:text-2xl lg:text-[26px] tracking-[0.02em] text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#b9acd8]"
          >
            {SITE_CONFIG.brandName[locale]}
          </a>

          {/* Zone 2: Shared 6 Navigation Links */}
          <nav
            className="hidden xl:flex items-center gap-6 text-[13px] font-medium text-white/90"
            aria-label="Primary site navigation"
          >
            {SITE_CONFIG.navLinks.map((link) => (
              <a
                key={link.targetId}
                href={`#${link.targetId}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection(link.targetId);
                }}
                className="relative py-1.5 hover:text-white transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[2px] after:bg-[#b9acd8] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left am-clean-tracking"
              >
                {link.label[locale]}
              </a>
            ))}
          </nav>

          {/* Zone 3: Language Switcher (አማርኛ | EN) + Primary CTA + Mobile Trigger */}
          <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">
            {/* Bilingual Switcher */}
            <div
              className="inline-flex items-center border border-white/25 bg-[#162447]/60 text-[11px] font-semibold"
              role="group"
              aria-label="Language selection"
            >
              <button
                type="button"
                onClick={() => setLocale('am')}
                aria-pressed={locale === 'am'}
                className={`px-2.5 py-1.5 min-h-[34px] transition-colors whitespace-nowrap ${
                  locale === 'am'
                    ? 'bg-[#b9acd8] text-[#1f2f5c]'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                አማርኛ
              </button>
              <span className="text-white/30 select-none" aria-hidden="true">
                |
              </span>
              <button
                type="button"
                onClick={() => setLocale('en')}
                aria-pressed={locale === 'en'}
                className={`px-2.5 py-1.5 min-h-[34px] transition-colors whitespace-nowrap ${
                  locale === 'en'
                    ? 'bg-[#b9acd8] text-[#1f2f5c]'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                EN
              </button>
            </div>

            {/* Primary CTA */}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('contact');
              }}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 min-h-[40px] bg-[#b9acd8] text-[#1f2f5c] text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#c8bde4] transition-colors whitespace-nowrap shrink-0 am-clean-tracking"
            >
              {t.header.bookCta}
            </a>

            {/* Single Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={t.header.openMenu}
              className="xl:hidden inline-flex items-center justify-center w-10 h-10 text-white hover:text-[#b9acd8] transition-colors focus-visible:outline-2 focus-visible:outline-[#b9acd8]"
            >
              <Menu className="w-6 h-6" strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </header>

      {/* Single Mobile Menu Drawer Connected to SiteHeader */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={t.header.menuTitle}
        >
          <div
            className="fixed inset-0 bg-[#111d3a]/75 backdrop-blur-sm"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 w-full max-w-sm bg-[#1d2f57] border-l border-white/15 h-full flex flex-col justify-between p-6 sm:p-8 overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-white/15">
                <span className="font-serif-display text-2xl text-white">
                  {SITE_CONFIG.brandName[locale]}
                </span>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label={t.header.closeMenu}
                  className="w-11 h-11 flex items-center justify-center text-white/80 hover:text-white transition-colors"
                >
                  <X className="w-6 h-6" strokeWidth={1.6} />
                </button>
              </div>

              {/* Language Switch inside Drawer for Easy Thumb Access */}
              <div className="mt-5 flex items-center justify-between py-2 border-b border-white/10">
                <span className="text-xs text-white/70">
                  {locale === 'am' ? 'ቋንቋ / Language' : 'Language / ቋንቋ'}
                </span>
                <div className="inline-flex items-center border border-white/25">
                  <button
                    type="button"
                    onClick={() => setLocale('am')}
                    className={`px-3 py-1.5 text-xs font-semibold ${
                      locale === 'am' ? 'bg-[#b9acd8] text-[#1f2f5c]' : 'text-white/80'
                    }`}
                  >
                    አማርኛ
                  </button>
                  <button
                    type="button"
                    onClick={() => setLocale('en')}
                    className={`px-3 py-1.5 text-xs font-semibold ${
                      locale === 'en' ? 'bg-[#b9acd8] text-[#1f2f5c]' : 'text-white/80'
                    }`}
                  >
                    EN
                  </button>
                </div>
              </div>

              <nav className="mt-5 flex flex-col" aria-label="Mobile navigation">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onJumpToTop();
                  }}
                  className="text-left py-3.5 px-2 text-base font-medium text-white/90 hover:text-[#b9acd8] border-b border-white/10 transition-colors"
                >
                  {t.header.viewAscent}
                </button>

                {SITE_CONFIG.navLinks.map((link) => (
                  <button
                    key={link.targetId}
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onNavigateSection(link.targetId);
                    }}
                    className="text-left py-3.5 px-2 text-base font-medium text-white/90 hover:text-[#b9acd8] border-b border-white/10 transition-colors"
                  >
                    {link.label[locale]}
                  </button>
                ))}

                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenFloorPlans();
                  }}
                  className="text-left py-3.5 px-2 text-base font-medium text-white/90 hover:text-[#b9acd8] border-b border-white/10 transition-colors"
                >
                  {t.header.floorPlansLink}
                </button>
              </nav>
            </div>

            <div className="pt-8 space-y-4">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onNavigateSection('contact');
                }}
                className="w-full py-3.5 px-5 bg-[#b9acd8] text-[#1f2f5c] text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#c8bde4] transition-colors am-clean-tracking"
              >
                {t.header.bookCta}
              </button>
              <p className="text-xs text-white/60 leading-relaxed">
                {SITE_CONFIG.contact.galleryAddress[locale]}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
