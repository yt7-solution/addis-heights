'use client';

import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { getSceneImageUrl } from '@/config/assets';
import { useLanguage } from '@/context/LanguageContext';
import { AMENITIES, type AmenityItem } from '@/data/amenities';
import ResilientImage from '@/components/ui/ResilientImage';

interface AmenitiesSectionProps {
  onInquireAmenity: (amenity: AmenityItem) => void;
}

export default function AmenitiesSection({ onInquireAmenity }: AmenitiesSectionProps) {
  const { locale, t } = useLanguage();

  return (
    <section id="amenities" className="bg-[#1d2f57] text-white py-20 sm:py-28 scroll-mt-16">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-white/12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#b9acd8] am-clean-tracking">
              {t.amenities.eyebrow}
            </p>
            <h2 className="mt-3 font-serif-display text-3xl sm:text-4xl lg:text-5xl text-white leading-[1.15] text-balance">
              {t.amenities.heading}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-white/75 max-w-md leading-relaxed">
            {t.amenities.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {AMENITIES.map((amenity) => (
            <article
              key={amenity.id}
              className="group relative min-h-[340px] sm:min-h-[380px] overflow-hidden border border-white/12 bg-[#162447] flex flex-col justify-end"
            >
              <div className="absolute inset-0">
                <ResilientImage
                  src={getSceneImageUrl(amenity.sceneIndex)}
                  alt={`${amenity.title[locale]} — ${amenity.subtitle[locale]}`}
                  className="w-full h-full"
                  imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  fallbackLabel={amenity.title[locale]}
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#111d3a]/95 via-[#111d3a]/55 to-[#111d3a]/20"
                  aria-hidden="true"
                />
              </div>

              <div className="relative z-10 p-6 sm:p-7">
                <div className="flex items-center gap-2 text-xs text-[#b9acd8] font-medium">
                  <span>{amenity.floorLevel[locale]}</span>
                  <span aria-hidden="true">·</span>
                  <span>{amenity.subtitle[locale]}</span>
                </div>

                <h3 className="mt-2 font-serif-display text-2xl text-white">
                  {amenity.title[locale]}
                </h3>

                <p className="mt-2.5 text-sm text-white/80 leading-relaxed">
                  {amenity.description[locale]}
                </p>

                <button
                  type="button"
                  onClick={() => onInquireAmenity(amenity)}
                  className="mt-5 min-h-[40px] inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#b9acd8] hover:text-white transition-colors am-clean-tracking"
                >
                  <span>{t.amenities.cta}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.8} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
