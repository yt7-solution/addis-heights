'use client';

import React from 'react';
import {
  ArrowRight,
  Building2,
  CalendarClock,
  Compass,
  KeyRound,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import type { ServiceItem } from '@/data/services';

interface ServiceCardProps {
  service: ServiceItem;
  onLearnMore: (service: ServiceItem) => void;
}

const ICONS = {
  Building2,
  KeyRound,
  ShieldCheck,
  Compass,
  TrendingUp,
  CalendarClock,
};

export default function ServiceCard({ service, onLearnMore }: ServiceCardProps) {
  const { locale, t } = useLanguage();
  const Icon = ICONS[service.iconName];

  return (
    <article className="bg-[#f6f6fa] border border-[#294477]/12 p-7 sm:p-8 flex flex-col justify-between transition-colors duration-200 hover:border-[#294477]/35">
      <div>
        <div className="flex items-center justify-between">
          <span className="font-serif-display text-lg text-[#475787] tabular-nums">
            {service.index}.
          </span>
          <div className="w-10 h-10 flex items-center justify-center bg-white border border-[#294477]/12 text-[#1d2f57]">
            <Icon className="w-5 h-5" strokeWidth={1.6} />
          </div>
        </div>

        <h3 className="mt-6 font-serif-display text-2xl text-[#1d2f57] leading-snug">
          {service.title[locale]}
        </h3>
        <p className="mt-3 text-sm text-[#475787] leading-relaxed">
          {service.shortDescription[locale]}
        </p>
      </div>

      <div className="mt-8 pt-5 border-t border-[#294477]/10">
        <button
          type="button"
          onClick={() => onLearnMore(service)}
          className="min-h-[44px] inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#1d2f57] hover:text-[#294477] group am-clean-tracking"
        >
          <span>{t.services.learnMore}</span>
          <ArrowRight
            className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
            strokeWidth={1.8}
          />
        </button>
      </div>
    </article>
  );
}
