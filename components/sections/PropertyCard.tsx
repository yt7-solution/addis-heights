'use client';

import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { getSceneImageUrl } from '@/config/assets';
import { useLanguage } from '@/context/LanguageContext';
import type { PropertyListing } from '@/data/properties';
import ResilientImage from '@/components/ui/ResilientImage';

interface PropertyCardProps {
  property: PropertyListing;
  onViewDetails: (property: PropertyListing) => void;
  onBookViewing: (property: PropertyListing) => void;
}

export default function PropertyCard({
  property,
  onViewDetails,
  onBookViewing,
}: PropertyCardProps) {
  const { locale, t } = useLanguage();
  const imageUrl = getSceneImageUrl(property.sceneIndex);

  return (
    <article className="group bg-white border border-[#294477]/12 flex flex-col justify-between transition-colors duration-200 hover:border-[#294477]/35">
      <div>
        <div className="relative aspect-[16/10] w-full overflow-hidden">
          <ResilientImage
            src={imageUrl}
            alt={`${property.name[locale]} — ${property.location[locale]}`}
            className="w-full h-full"
            imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            fallbackLabel={property.name[locale]}
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#162344]/60 via-transparent to-transparent"
            aria-hidden="true"
          />
          <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white/95 font-medium">
            <span>{property.level[locale]}</span>
            <span className="tabular-nums">{property.areaSqm} m²</span>
          </div>
        </div>

        <div className="p-6 sm:p-7">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#475787] font-medium">
            <span>{property.propertyType[locale]}</span>
            <span aria-hidden="true">·</span>
            <span>{property.location[locale]}</span>
          </div>

          <h3 className="mt-2 font-serif-display text-2xl text-[#1d2f57] leading-snug">
            {property.name[locale]}
          </h3>

          <p className="mt-3 text-sm text-[#475787] leading-relaxed">
            {property.shortDescription[locale]}
          </p>

          <dl className="mt-5 pt-4 border-t border-[#294477]/10 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div>
              <dt className="text-[#475787]/80">{t.properties.labels.bedrooms}</dt>
              <dd className="mt-0.5 font-semibold text-[#1d2f57] tabular-nums">
                {property.bedrooms > 0 ? property.bedrooms : '—'}
              </dd>
            </div>
            <div>
              <dt className="text-[#475787]/80">{t.properties.labels.bathrooms}</dt>
              <dd className="mt-0.5 font-semibold text-[#1d2f57] tabular-nums">
                {property.bathrooms}
              </dd>
            </div>
            <div>
              <dt className="text-[#475787]/80">{t.properties.labels.area}</dt>
              <dd className="mt-0.5 font-semibold text-[#1d2f57] tabular-nums">
                {property.areaSqm} m²
              </dd>
            </div>
            <div>
              <dt className="text-[#475787]/80">{t.properties.labels.guide}</dt>
              <dd className="mt-0.5 font-semibold text-[#1d2f57] tabular-nums truncate">
                {property.priceLabel[locale]}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-2 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => onViewDetails(property)}
          className="flex-1 min-w-[130px] min-h-[44px] px-4 py-2.5 border border-[#294477]/30 text-[#1d2f57] text-xs font-semibold tracking-[0.12em] uppercase hover:border-[#1d2f57] hover:bg-[#f6f6fa] transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap am-clean-tracking"
        >
          <span>{t.properties.labels.viewDetails}</span>
          <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.8} />
        </button>
        <button
          type="button"
          onClick={() => onBookViewing(property)}
          className="flex-1 min-w-[140px] min-h-[44px] px-4 py-2.5 bg-[#1d2f57] text-white text-xs font-semibold tracking-[0.12em] uppercase hover:bg-[#294477] transition-colors inline-flex items-center justify-center whitespace-nowrap am-clean-tracking"
        >
          {t.properties.labels.bookViewing}
        </button>
      </div>
    </article>
  );
}
