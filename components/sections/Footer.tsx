'use client';

import React from 'react';
import { SITE_CONFIG } from '@/config/site';
import { useLanguage } from '@/context/LanguageContext';
import { PROPERTIES, type PropertyListing } from '@/data/properties';
import { SERVICES, type ServiceItem } from '@/data/services';

interface FooterProps {
  onNavigateSection: (id: string) => void;
  onSelectProperty: (property: PropertyListing) => void;
  onSelectService: (service: ServiceItem) => void;
  onReplayHero: () => void;
}

export default function Footer({
  onNavigateSection,
  onSelectProperty,
  onSelectService,
  onReplayHero,
}: FooterProps) {
  const { locale, t } = useLanguage();

  return (
    <footer className="bg-[#111d3a] text-white border-t border-white/10 pt-16 pb-12">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <button
              type="button"
              onClick={onReplayHero}
              className="font-serif-display text-2xl sm:text-3xl tracking-[0.02em] text-white text-left hover:text-[#b9acd8] transition-colors"
            >
              {SITE_CONFIG.brandName[locale]}
            </button>
            <p className="text-sm text-white/70 leading-relaxed max-w-sm">
              {t.hero.subheadline}
            </p>
            <p className="text-xs text-[#b9acd8]/85">{t.footer.demoTag}</p>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#b9acd8] am-clean-tracking">
              {t.footer.navHeading}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li>
                <button
                  type="button"
                  onClick={onReplayHero}
                  className="hover:text-white transition-colors"
                >
                  {t.header.viewAscent}
                </button>
              </li>
              {SITE_CONFIG.navLinks.map((link) => (
                <li key={link.targetId}>
                  <a
                    href={`#${link.targetId}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateSection(link.targetId);
                    }}
                    className="hover:text-white transition-colors"
                  >
                    {link.label[locale]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Property Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#b9acd8] am-clean-tracking">
              {t.footer.propertiesHeading}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              {PROPERTIES.map((prop) => (
                <li key={prop.id}>
                  <button
                    type="button"
                    onClick={() => onSelectProperty(prop)}
                    className="text-left hover:text-white transition-colors"
                  >
                    {prop.name[locale]}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services & Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#b9acd8] am-clean-tracking">
              {t.footer.servicesHeading}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              {SERVICES.map((srv) => (
                <li key={srv.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(srv)}
                    className="text-left hover:text-white transition-colors"
                  >
                    {srv.title[locale]}
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-6 pt-4 border-t border-white/10 text-xs text-white/65 space-y-1">
              <p>{SITE_CONFIG.contact.galleryAddress[locale]}</p>
              <p className="tabular-nums">{SITE_CONFIG.contact.phone}</p>
              <p>{SITE_CONFIG.contact.email}</p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-white/60">
          <p>{t.footer.copyright}</p>
          <div className="flex flex-wrap items-center gap-5">
            {SITE_CONFIG.socials.map((soc) => (
              <a
                key={soc.label.en}
                href={soc.href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection(soc.href.replace('#', ''));
                }}
                className="hover:text-white transition-colors"
              >
                {soc.label[locale]}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
