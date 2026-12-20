'use client';

import React, { useEffect } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import { getSceneImageUrl } from '@/config/assets';
import { useLanguage } from '@/context/LanguageContext';
import { PROPERTIES, type PropertyListing } from '@/data/properties';
import type { ServiceItem } from '@/data/services';
import ResilientImage from '@/components/ui/ResilientImage';

interface PropertyModalProps {
  property: PropertyListing | null;
  onClose: () => void;
  onBookViewing: (property: PropertyListing) => void;
  onJumpToRideTime: (time: number) => void;
}

export function PropertyModal({
  property,
  onClose,
  onBookViewing,
  onJumpToRideTime,
}: PropertyModalProps) {
  const { locale, t } = useLanguage();

  useEffect(() => {
    if (!property) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [property, onClose]);

  if (!property) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="prop-modal-title"
    >
      <div
        className="fixed inset-0 bg-[#111d3a]/80 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white text-[#1d2f57] border border-[#294477]/20">
        <div className="relative aspect-[16/9] w-full">
          <ResilientImage
            src={getSceneImageUrl(property.sceneIndex)}
            alt={property.name[locale]}
            className="w-full h-full"
            fallbackLabel={property.name[locale]}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={t.modals.close}
            className="absolute top-4 right-4 w-11 h-11 bg-[#1d2f57]/85 text-white flex items-center justify-center hover:bg-[#1d2f57] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#475787] font-medium">
            <span>{property.level[locale]}</span>
            <span aria-hidden="true">·</span>
            <span>{property.propertyType[locale]}</span>
            <span aria-hidden="true">·</span>
            <span>{property.location[locale]}</span>
          </div>

          <h3 id="prop-modal-title" className="mt-2 font-serif-display text-3xl text-[#1d2f57]">
            {property.name[locale]}
          </h3>
          <p className="mt-3 text-sm text-[#475787] leading-relaxed">
            {property.architecturalOverview[locale]}
          </p>

          <dl className="mt-6 py-4 border-y border-[#294477]/12 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
            <div>
              <dt className="text-[#475787]">{t.modals.bedroomsBaths}</dt>
              <dd className="mt-1 font-semibold text-[#1d2f57] tabular-nums">
                {property.bedrooms > 0 ? `${property.bedrooms} / ` : '— / '}
                {property.bathrooms}
              </dd>
            </div>
            <div>
              <dt className="text-[#475787]">{t.modals.interiorArea}</dt>
              <dd className="mt-1 font-semibold text-[#1d2f57] tabular-nums">
                {property.areaSqm} m²
              </dd>
            </div>
            <div>
              <dt className="text-[#475787]">{t.modals.terrace}</dt>
              <dd className="mt-1 font-semibold text-[#1d2f57] tabular-nums">
                {property.terraceSqm} m²
              </dd>
            </div>
            <div>
              <dt className="text-[#475787]">{t.modals.guidePrice}</dt>
              <dd className="mt-1 font-semibold text-[#1d2f57] tabular-nums">
                {property.priceLabel[locale]}
              </dd>
            </div>
          </dl>

          <ul className="mt-6 space-y-2.5">
            {property.highlights[locale].map((hl) => (
              <li key={hl} className="flex items-start gap-2.5 text-sm text-[#1d2f57]">
                <Check className="w-4 h-4 text-[#294477] shrink-0 mt-0.5" strokeWidth={2} />
                <span>{hl}</span>
              </li>
            ))}
          </ul>

          <p className="mt-5 text-xs text-[#475787]">{property.demonstrationNotice[locale]}</p>

          <div className="mt-7 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                onClose();
                onBookViewing(property);
              }}
              className="flex-1 min-w-[180px] min-h-[46px] px-6 py-3 bg-[#1d2f57] text-white text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#294477] transition-colors am-clean-tracking"
            >
              {t.properties.labels.bookViewing}
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onJumpToRideTime(property.heroRideTime);
              }}
              className="min-h-[46px] px-5 py-3 border border-[#294477]/30 text-[#1d2f57] text-xs font-semibold tracking-[0.12em] uppercase hover:border-[#1d2f57] transition-colors am-clean-tracking"
            >
              {t.modals.viewInTour}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onScheduleService: (service: ServiceItem) => void;
}

export function ServiceModal({
  service,
  onClose,
  onScheduleService,
}: ServiceModalProps) {
  const { locale, t } = useLanguage();

  useEffect(() => {
    if (!service) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="srv-modal-title"
    >
      <div
        className="fixed inset-0 bg-[#111d3a]/80 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-xl bg-white text-[#1d2f57] border border-[#294477]/20 p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[#475787] tabular-nums am-clean-tracking">
              {service.index}
            </span>
            <h3 id="srv-modal-title" className="mt-1 font-serif-display text-3xl text-[#1d2f57]">
              {service.title[locale]}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.modals.close}
            className="w-11 h-11 flex items-center justify-center text-[#475787] hover:text-[#1d2f57]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="mt-4 text-sm text-[#475787] leading-relaxed">
          {service.extendedSummary[locale]}
        </p>

        <h4 className="mt-6 text-xs font-semibold tracking-[0.14em] uppercase text-[#1d2f57] am-clean-tracking">
          {t.services.scopeHeading}
        </h4>
        <ul className="mt-3 space-y-2.5">
          {service.deliverables[locale].map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm text-[#1d2f57]">
              <Check className="w-4 h-4 text-[#294477] shrink-0 mt-0.5" strokeWidth={2} />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-8 pt-5 border-t border-[#294477]/12 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              onScheduleService(service);
            }}
            className="flex-1 min-h-[46px] px-6 py-3 bg-[#1d2f57] text-white text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#294477] transition-colors inline-flex items-center justify-center gap-2 am-clean-tracking"
          >
            <span>{t.services.scheduleBtn}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

interface FloorPlanModalProps {
  open: boolean;
  onClose: () => void;
  onJumpToRideTime: (time: number) => void;
  onSelectProperty: (property: PropertyListing) => void;
}

export function FloorPlanModal({
  open,
  onClose,
  onJumpToRideTime,
  onSelectProperty,
}: FloorPlanModalProps) {
  const { locale, t } = useLanguage();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const chapters = [
    {
      label: { am: 'የመግቢያ ጣራ እና ቫሌት', en: 'Arrival Canopy & Valet' },
      level: { am: 'ምድር ወለል', en: 'Ground' },
      time: 2.35,
    },
    {
      label: { am: 'ባለሁለት ፎቅ ሎቢ እና ላውንጅ', en: "Double-Height Lobby & Lounge" },
      level: { am: 'ወለል 01', en: 'Level 01' },
      time: 3.9,
    },
    {
      label: { am: 'ባለ 3 መኝታ አፓርታማ', en: 'Three-Bedroom Sky Apartment' },
      level: { am: 'ወለል 32', en: 'Level 32' },
      time: 6.1,
    },
    {
      label: { am: 'ፓኖራሚክ ሰሚት ፔንትሃውስ', en: 'Panoramic Summit Penthouse' },
      level: { am: 'ወለል 48', en: 'Level 48' },
      time: 7.75,
    },
    {
      label: { am: 'ሩፍቶፕ ኢንፊኒቲ ገንዳ', en: 'Rooftop Infinity Pool & Dining' },
      level: { am: 'ሩፍቶፕ', en: 'Rooftop' },
      time: 8.85,
    },
    {
      label: { am: 'የምሽት ከተማ እይታ', en: 'Night Skyline Finale' },
      level: { am: 'ውጫዊ እይታ', en: 'Tower Exterior' },
      time: 10,
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="fp-modal-title"
    >
      <div
        className="fixed inset-0 bg-[#111d3a]/80 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-2xl bg-[#1d2f57] text-white border border-white/20 p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/15">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#b9acd8] am-clean-tracking">
              {t.modals.fpEyebrow}
            </p>
            <h3 id="fp-modal-title" className="mt-1 font-serif-display text-3xl text-white">
              {t.modals.fpTitle}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.modals.close}
            className="w-11 h-11 flex items-center justify-center text-white/75 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-6">
          <h4 className="text-xs font-semibold tracking-[0.14em] uppercase text-white/70 am-clean-tracking">
            {t.modals.fpJumpTitle}
          </h4>
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {chapters.map((ch) => (
              <button
                key={ch.time}
                type="button"
                onClick={() => {
                  onClose();
                  onJumpToRideTime(ch.time);
                }}
                className="text-left p-4 bg-[#162447] border border-white/15 hover:border-[#b9acd8] transition-colors flex items-center justify-between gap-3"
              >
                <div>
                  <span className="text-[11px] text-[#b9acd8] font-semibold uppercase tracking-wider am-clean-tracking">
                    {ch.level[locale]}
                  </span>
                  <p className="text-sm font-medium text-white mt-0.5">{ch.label[locale]}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#b9acd8] shrink-0" />
              </button>
            ))}
          </div>
        </div>

        <div className="mt-7 pt-6 border-t border-white/15">
          <h4 className="text-xs font-semibold tracking-[0.14em] uppercase text-white/70 am-clean-tracking">
            {t.modals.fpSpecsTitle}
          </h4>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {PROPERTIES.map((prop) => (
              <button
                key={prop.id}
                type="button"
                onClick={() => {
                  onClose();
                  onSelectProperty(prop);
                }}
                className="min-h-[42px] px-4 py-2 bg-[#b9acd8] text-[#1f2f5c] text-xs font-semibold hover:bg-[#c8bde4] transition-colors"
              >
                {prop.name[locale]} ({prop.level[locale]})
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
