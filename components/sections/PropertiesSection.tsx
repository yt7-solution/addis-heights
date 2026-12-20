'use client';

import React, { useMemo, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { PROPERTIES, type PropertyCategory, type PropertyListing } from '@/data/properties';
import PropertyCard from './PropertyCard';

interface PropertiesSectionProps {
  onViewDetails: (property: PropertyListing) => void;
  onBookViewing: (property: PropertyListing) => void;
}

const CATEGORIES: PropertyCategory[] = [
  'All',
  'Sale',
  'Rent',
  'Luxury',
  'Villa',
  'Commercial',
  'Development',
];

export default function PropertiesSection({
  onViewDetails,
  onBookViewing,
}: PropertiesSectionProps) {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<PropertyCategory>('All');

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return PROPERTIES;
    return PROPERTIES.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="properties"
      className="bg-[#f6f6fa] text-[#1d2f57] py-20 sm:py-28 border-t border-[#294477]/10 scroll-mt-16"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-7 pb-10 border-b border-[#294477]/12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#475787] am-clean-tracking">
              {t.properties.eyebrow}
            </p>
            <h2 className="mt-3 font-serif-display text-3xl sm:text-4xl lg:text-5xl text-[#1d2f57] leading-[1.15] text-balance">
              {t.properties.heading}
            </h2>
            <p className="mt-4 text-base text-[#475787] leading-relaxed">
              {t.properties.subtitle}
            </p>
          </div>

          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#e8e7ee]/80 border border-[#294477]/12 self-start"
            role="tablist"
            aria-label={t.properties.eyebrow}
          >
            {CATEGORIES.map((cat) => {
              const selected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-2 text-xs font-semibold tracking-[0.1em] uppercase transition-colors whitespace-nowrap min-h-[40px] am-clean-tracking ${
                    selected
                      ? 'bg-[#1d2f57] text-white'
                      : 'text-[#475787] hover:text-[#1d2f57]'
                  }`}
                >
                  {t.properties.filters[cat]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              onViewDetails={onViewDetails}
              onBookViewing={onBookViewing}
            />
          ))}
        </div>

        <p className="mt-8 text-xs text-[#475787]/90">
          {t.properties.labels.demoNotice}
        </p>
      </div>
    </section>
  );
}
