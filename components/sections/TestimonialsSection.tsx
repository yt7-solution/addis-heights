'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';

export default function TestimonialsSection() {
  const { t } = useLanguage();

  return (
    <section
      id="testimonials"
      className="bg-white text-[#1d2f57] py-20 sm:py-28 border-t border-[#294477]/10 scroll-mt-16"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl pb-12">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#475787] am-clean-tracking">
            {t.testimonials.eyebrow}
          </p>
          <h2 className="mt-3 font-serif-display text-3xl sm:text-4xl lg:text-5xl text-[#1d2f57] leading-[1.15] text-balance">
            {t.testimonials.heading}
          </h2>
          <p className="mt-4 text-base text-[#475787] leading-relaxed">
            {t.testimonials.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.testimonials.items.map((item) => (
            <blockquote
              key={item.name}
              className="bg-[#f6f6fa] border border-[#294477]/12 p-7 sm:p-8 flex flex-col justify-between"
            >
              <p className="text-sm sm:text-base text-[#1d2f57] leading-relaxed">
                “{item.quote}”
              </p>
              <footer className="mt-6 pt-5 border-t border-[#294477]/10">
                <p className="font-serif-display text-lg text-[#1d2f57]">{item.name}</p>
                <p className="mt-0.5 text-xs text-[#475787]">{item.role}</p>
              </footer>
            </blockquote>
          ))}
        </div>

        <p className="mt-6 text-xs text-[#475787]/85">{t.testimonials.disclaimer}</p>
      </div>
    </section>
  );
}
