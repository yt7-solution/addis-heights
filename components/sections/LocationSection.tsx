'use client';

import React from 'react';
import { Compass, MapPin, TrainFront } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface LocationSectionProps {
  onBookDirectionsTour: () => void;
}

export default function LocationSection({ onBookDirectionsTour }: LocationSectionProps) {
  const { t } = useLanguage();

  return (
    <section id="location" className="bg-[#f6f6fa] text-[#1d2f57] py-20 sm:py-28 scroll-mt-16">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
          {/* Left: Location & Surroundings */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#475787] am-clean-tracking">
                {t.location.eyebrow}
              </p>
              <h2 className="mt-3 font-serif-display text-3xl sm:text-4xl lg:text-5xl text-[#1d2f57] leading-[1.15] text-balance">
                {t.location.heading}
              </h2>
              <p className="mt-5 text-base text-[#475787] leading-relaxed">
                {t.location.intro}
              </p>

              {/* Nearby Highlights */}
              <div className="mt-10">
                <h3 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#1d2f57] pb-3 border-b border-[#294477]/15 flex items-center gap-2 am-clean-tracking">
                  <Compass className="w-4 h-4 text-[#475787]" strokeWidth={1.6} />
                  <span>{t.location.attractionsTitle}</span>
                </h3>
                <ul className="divide-y divide-[#294477]/10">
                  {t.location.attractions.map((item) => (
                    <li
                      key={item.name}
                      className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4"
                    >
                      <div>
                        <p className="font-medium text-[#1d2f57] text-sm">{item.name}</p>
                        <p className="text-xs text-[#475787] mt-0.5">{item.detail}</p>
                      </div>
                      <span className="text-xs font-semibold text-[#294477] whitespace-nowrap tabular-nums">
                        {item.distance}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Transportation & Accessibility */}
              <div className="mt-8">
                <h3 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#1d2f57] pb-3 border-b border-[#294477]/15 flex items-center gap-2 am-clean-tracking">
                  <TrainFront className="w-4 h-4 text-[#475787]" strokeWidth={1.6} />
                  <span>{t.location.transitTitle}</span>
                </h3>
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {t.location.transit.map((tr) => (
                    <div key={tr.mode} className="bg-white border border-[#294477]/12 p-4">
                      <p className="text-xs font-semibold text-[#1d2f57]">{tr.mode}</p>
                      <p className="mt-1.5 text-xs text-[#475787] leading-relaxed">{tr.note}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Phase 1 Architectural Map Placeholder */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="flex-1 min-h-[420px] bg-[#1d2f57] text-white border border-[#294477]/20 p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
              <div
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(185,172,216,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(185,172,216,0.35) 1px, transparent 1px)',
                  backgroundSize: '44px 44px',
                }}
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -right-24 -top-24 w-[380px] h-[380px] rounded-full border border-[#b9acd8]/20"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -right-12 -top-12 w-[260px] h-[260px] rounded-full border border-[#b9acd8]/25"
                aria-hidden="true"
              />

              <div className="relative z-10 flex items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#b9acd8] am-clean-tracking">
                    {t.location.mapEyebrow}
                  </span>
                  <h3 className="mt-1 font-serif-display text-2xl text-white">
                    {t.location.mapTitle}
                  </h3>
                </div>
                <div className="w-10 h-10 flex items-center justify-center border border-white/20 bg-[#162447]/70 text-[#b9acd8]">
                  <MapPin className="w-5 h-5" strokeWidth={1.6} />
                </div>
              </div>

              <div className="relative z-10 my-10 py-8 border-y border-white/15 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="bg-[#162447]/80 border border-[#b9acd8]/40 p-5">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#b9acd8] font-semibold am-clean-tracking">
                    {t.location.mapMarkerTag}
                  </p>
                  <p className="mt-1.5 font-serif-display text-xl text-white">
                    {t.location.mapMarkerTitle}
                  </p>
                  <p className="mt-1 text-xs text-white/75">{t.location.mapMarkerDesc}</p>
                </div>

                <div className="bg-[#162447]/65 border border-white/15 p-5 flex flex-col justify-between">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-white/70 font-semibold am-clean-tracking">
                    {t.location.mapPhase2Tag}
                  </p>
                  <p className="mt-1.5 text-xs text-white/85 leading-relaxed">
                    {t.location.mapPhase2Desc}
                  </p>
                </div>
              </div>

              <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-white/70 max-w-md leading-relaxed">
                  {t.location.mapNotice}
                </p>
                <button
                  type="button"
                  onClick={onBookDirectionsTour}
                  className="min-h-[44px] px-5 py-2.5 bg-[#b9acd8] text-[#1f2f5c] text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#c8bde4] transition-colors whitespace-nowrap shrink-0 am-clean-tracking"
                >
                  {t.location.mapCta}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
