'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';

export default function WhyChooseUsSection() {
  const { t } = useLanguage();

  return (
    <section
      id="why-choose-us"
      className="bg-white text-[#1d2f57] py-20 sm:py-28 border-b border-[#294477]/10 scroll-mt-16"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#294477]/12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#475787] am-clean-tracking">
              {t.whyChooseUs.eyebrow}
            </p>
            <h2 className="mt-3 font-serif-display text-3xl sm:text-4xl lg:text-5xl text-[#1d2f57] leading-[1.15] text-balance">
              {t.whyChooseUs.heading}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#475787] max-w-md leading-relaxed">
            {t.whyChooseUs.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.whyChooseUs.pillars.map((pillar) => (
            <article
              key={pillar.index}
              className="bg-[#f6f6fa] border border-[#294477]/12 p-7 flex flex-col justify-between"
            >
              <div>
                <span className="font-serif-display text-lg text-[#475787] tabular-nums">
                  {pillar.index}.
                </span>
                <h3 className="mt-5 font-serif-display text-2xl text-[#1d2f57] leading-snug">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm text-[#475787] leading-relaxed">
                  {pillar.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
