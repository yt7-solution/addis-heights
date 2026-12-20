'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { SERVICES, type ServiceItem } from '@/data/services';
import ServiceCard from './ServiceCard';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
}

export default function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const { t } = useLanguage();

  return (
    <section id="services" className="bg-white text-[#1d2f57] py-20 sm:py-28 scroll-mt-16">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl pb-12">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#475787] am-clean-tracking">
            {t.services.eyebrow}
          </p>
          <h2 className="mt-3 font-serif-display text-3xl sm:text-4xl lg:text-5xl text-[#1d2f57] leading-[1.15] text-balance">
            {t.services.heading}
          </h2>
          <p className="mt-4 text-base text-[#475787] leading-relaxed">
            {t.services.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onLearnMore={onSelectService}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
