'use client';

import React from 'react';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import { useLanguage } from '@/context/LanguageContext';
import BookingForm from './BookingForm';
import ResidenceAdvisor from './ResidenceAdvisor';

interface ContactSectionProps {
  selectedPropertyId: string;
  selectedInquiryContext: string;
  onPropertyIdChange: (id: string) => void;
}

export default function ContactSection({
  selectedPropertyId,
  selectedInquiryContext,
  onPropertyIdChange,
}: ContactSectionProps) {
  const { locale, t } = useLanguage();

  return (
    <section id="contact" className="bg-[#1d2f57] text-white py-20 sm:py-28 scroll-mt-16">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#b9acd8] am-clean-tracking">
              {t.contact.eyebrow}
            </p>
            <h2 className="mt-3 font-serif-display text-3xl sm:text-4xl lg:text-5xl text-white leading-[1.15] text-balance">
              {t.contact.heading}
            </h2>
            <p className="mt-4 text-base text-white/80 leading-relaxed">
              {t.contact.subtitle}
            </p>

            <div className="mt-8 space-y-5 text-sm">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-4 h-4 text-[#b9acd8] shrink-0 mt-1" strokeWidth={1.6} />
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-white/60 am-clean-tracking">
                    {t.contact.labels.address}
                  </p>
                  <p className="mt-0.5 text-white/95">
                    {SITE_CONFIG.contact.galleryAddress[locale]}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-4 h-4 text-[#b9acd8] shrink-0 mt-1" strokeWidth={1.6} />
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-white/60 am-clean-tracking">
                    {t.contact.labels.phone}
                  </p>
                  <p className="mt-0.5 text-white/95 tabular-nums">{SITE_CONFIG.contact.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-4 h-4 text-[#b9acd8] shrink-0 mt-1" strokeWidth={1.6} />
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-white/60 am-clean-tracking">
                    {t.contact.labels.email}
                  </p>
                  <p className="mt-0.5 text-white/95">{SITE_CONFIG.contact.email}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-4 h-4 text-[#b9acd8] shrink-0 mt-1" strokeWidth={1.6} />
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-white/60 am-clean-tracking">
                    {t.contact.labels.hours}
                  </p>
                  <p className="mt-0.5 text-white/95">{SITE_CONFIG.contact.hours[locale]}</p>
                </div>
              </div>
            </div>

            <p className="mt-5 text-[11px] text-white/55">
              {SITE_CONFIG.contact.demoNote[locale]}
            </p>

            <ResidenceAdvisor />
          </div>

          <div className="lg:col-span-7">
            <BookingForm
              selectedPropertyId={selectedPropertyId}
              selectedInquiryContext={selectedInquiryContext}
              onPropertyIdChange={onPropertyIdChange}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
