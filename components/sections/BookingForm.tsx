'use client';

import React, { useState } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { PROPERTIES } from '@/data/properties';

interface BookingFormProps {
  selectedPropertyId: string;
  selectedInquiryContext: string;
  onPropertyIdChange: (id: string) => void;
}

interface FormValues {
  fullName: string;
  email: string;
  phone: string;
  preferredPropertyId: string;
  viewingDate: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  preferredPropertyId?: string;
  viewingDate?: string;
  message?: string;
}

export default function BookingForm({
  selectedPropertyId,
  selectedInquiryContext,
  onPropertyIdChange,
}: BookingFormProps) {
  const { locale, t } = useLanguage();
  const [values, setValues] = useState({
    fullName: '',
    email: '',
    phone: '',
    viewingDate: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedSummary, setSubmittedSummary] = useState<{
    propertyLabel: string;
    viewingDate: string;
  } | null>(null);

  const effectivePropertyId = selectedPropertyId || PROPERTIES[0].id;
  const effectiveMessage =
    values.message || (selectedInquiryContext ? selectedInquiryContext : '');

  const todayIso = new Date().toISOString().split('T')[0];

  function validate(v: FormValues): FormErrors {
    const next: FormErrors = {};
    if (v.fullName.trim().length < 2) {
      next.fullName = t.contact.form.errors.fullName;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) {
      next.email = t.contact.form.errors.email;
    }
    if (!/^[+\d\s().-]{7,22}$/.test(v.phone.trim())) {
      next.phone = t.contact.form.errors.phone;
    }
    if (!v.preferredPropertyId) {
      next.preferredPropertyId = t.contact.form.errors.property;
    }
    if (!v.viewingDate) {
      next.viewingDate = t.contact.form.errors.dateRequired;
    } else if (v.viewingDate < todayIso) {
      next.viewingDate = t.contact.form.errors.datePast;
    }
    if (v.message.trim().length > 0 && v.message.trim().length < 8) {
      next.message = t.contact.form.errors.messageShort;
    }
    return next;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const payload: FormValues = {
      fullName: values.fullName,
      email: values.email,
      phone: values.phone,
      preferredPropertyId: effectivePropertyId,
      viewingDate: values.viewingDate,
      message: effectiveMessage,
    };
    const nextErrors = validate(payload);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const matchedProp = PROPERTIES.find((p) => p.id === effectivePropertyId);
    const propertyLabel = matchedProp
      ? matchedProp.name[locale]
      : t.contact.form.generalOption;
    setSubmittedSummary({ propertyLabel, viewingDate: payload.viewingDate });
  }

  function updateField(
    key: 'fullName' | 'email' | 'phone' | 'viewingDate' | 'message',
    val: string
  ) {
    setValues((prev) => ({ ...prev, [key]: val }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  }

  return (
    <div className="bg-white text-[#1d2f57] p-7 sm:p-10 border border-white/15">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-5 border-b border-[#294477]/12">
        <div>
          <h3 className="font-serif-display text-2xl sm:text-3xl text-[#1d2f57]">
            {t.contact.form.title}
          </h3>
          <p className="mt-1 text-xs text-[#475787]">{t.contact.form.demoSubtitle}</p>
        </div>
      </div>

      {selectedInquiryContext && (
        <div className="mt-5 px-4 py-3 bg-[#f6f6fa] border border-[#294477]/15 text-xs text-[#1d2f57]">
          <span className="font-semibold text-[#475787]">
            {t.contact.form.selectedTopic}{' '}
          </span>
          <span className="font-medium">{selectedInquiryContext}</span>
        </div>
      )}

      {submittedSummary && (
        <div
          role="status"
          aria-live="polite"
          className="mt-6 p-5 bg-[#f6f6fa] border border-[#294477]/30 text-[#1d2f57]"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#294477] shrink-0 mt-0.5" strokeWidth={1.8} />
            <div className="text-sm space-y-1.5">
              <p className="font-semibold">{t.contact.form.successTitle}</p>
              <p className="text-xs text-[#475787] leading-relaxed">
                {t.contact.form.successBodyA}{' '}
                <strong className="text-[#1d2f57]">{submittedSummary.propertyLabel}</strong>{' '}
                {t.contact.form.successBodyB}{' '}
                <strong className="text-[#1d2f57]">{submittedSummary.viewingDate}</strong>{' '}
                {t.contact.form.successBodyC}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmittedSummary(null);
                  setValues({
                    fullName: '',
                    email: '',
                    phone: '',
                    viewingDate: '',
                    message: '',
                  });
                }}
                className="mt-2 inline-block text-xs font-semibold tracking-[0.12em] uppercase text-[#294477] underline underline-offset-4 hover:text-[#1d2f57] am-clean-tracking"
              >
                {t.contact.form.reset}
              </button>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="booking-fullName"
              className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#475787] am-clean-tracking"
            >
              {t.contact.form.fullName} <span aria-hidden="true">*</span>
            </label>
            <input
              id="booking-fullName"
              name="fullName"
              type="text"
              autoComplete="name"
              required
              value={values.fullName}
              onChange={(e) => updateField('fullName', e.target.value)}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? 'err-fullName' : undefined}
              placeholder={t.contact.form.fullNamePlaceholder}
              className="mt-2 w-full min-h-[44px] px-3.5 py-2.5 bg-[#f6f6fa] border border-[#294477]/20 text-sm text-[#1d2f57] placeholder:text-[#475787]/50 focus:outline-none focus:border-[#1d2f57]"
            />
            {errors.fullName && (
              <p id="err-fullName" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.fullName}</span>
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="booking-email"
              className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#475787] am-clean-tracking"
            >
              {t.contact.form.email} <span aria-hidden="true">*</span>
            </label>
            <input
              id="booking-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={values.email}
              onChange={(e) => updateField('email', e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'err-email' : undefined}
              placeholder={t.contact.form.emailPlaceholder}
              className="mt-2 w-full min-h-[44px] px-3.5 py-2.5 bg-[#f6f6fa] border border-[#294477]/20 text-sm text-[#1d2f57] placeholder:text-[#475787]/50 focus:outline-none focus:border-[#1d2f57]"
            />
            {errors.email && (
              <p id="err-email" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.email}</span>
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="booking-phone"
              className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#475787] am-clean-tracking"
            >
              {t.contact.form.phone} <span aria-hidden="true">*</span>
            </label>
            <input
              id="booking-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              required
              value={values.phone}
              onChange={(e) => updateField('phone', e.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'err-phone' : undefined}
              placeholder={t.contact.form.phonePlaceholder}
              className="mt-2 w-full min-h-[44px] px-3.5 py-2.5 bg-[#f6f6fa] border border-[#294477]/20 text-sm text-[#1d2f57] placeholder:text-[#475787]/50 focus:outline-none focus:border-[#1d2f57] tabular-nums"
            />
            {errors.phone && (
              <p id="err-phone" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.phone}</span>
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="booking-date"
              className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#475787] am-clean-tracking"
            >
              {t.contact.form.viewingDate} <span aria-hidden="true">*</span>
            </label>
            <input
              id="booking-date"
              name="viewingDate"
              type="date"
              min={todayIso}
              required
              value={values.viewingDate}
              onChange={(e) => updateField('viewingDate', e.target.value)}
              aria-invalid={Boolean(errors.viewingDate)}
              aria-describedby={errors.viewingDate ? 'err-date' : undefined}
              className="mt-2 w-full min-h-[44px] px-3.5 py-2.5 bg-[#f6f6fa] border border-[#294477]/20 text-sm text-[#1d2f57] focus:outline-none focus:border-[#1d2f57] tabular-nums"
            />
            {errors.viewingDate && (
              <p id="err-date" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.viewingDate}</span>
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="booking-property"
            className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#475787] am-clean-tracking"
          >
            {t.contact.form.property} <span aria-hidden="true">*</span>
          </label>
          <select
            id="booking-property"
            name="preferredProperty"
            value={effectivePropertyId}
            onChange={(e) => {
              onPropertyIdChange(e.target.value);
              setSubmittedSummary(null);
            }}
            aria-invalid={Boolean(errors.preferredPropertyId)}
            className="mt-2 w-full min-h-[44px] px-3.5 py-2.5 bg-[#f6f6fa] border border-[#294477]/20 text-sm text-[#1d2f57] focus:outline-none focus:border-[#1d2f57]"
          >
            {PROPERTIES.map((prop) => (
              <option key={prop.id} value={prop.id}>
                {prop.name[locale]} ({prop.level[locale]} · {prop.areaSqm} m²)
              </option>
            ))}
            <option value="general">{t.contact.form.generalOption}</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="booking-message"
            className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#475787] am-clean-tracking"
          >
            {t.contact.form.message}
          </label>
          <textarea
            id="booking-message"
            name="message"
            rows={4}
            value={effectiveMessage}
            onChange={(e) => updateField('message', e.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'err-message' : undefined}
            placeholder={t.contact.form.messagePlaceholder}
            className="mt-2 w-full px-3.5 py-2.5 bg-[#f6f6fa] border border-[#294477]/20 text-sm text-[#1d2f57] placeholder:text-[#475787]/50 focus:outline-none focus:border-[#1d2f57]"
          />
          {errors.message && (
            <p id="err-message" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.message}</span>
            </p>
          )}
        </div>

        <button
          type="submit"
          className="w-full min-h-[48px] px-6 py-3.5 bg-[#b9acd8] text-[#1f2f5c] text-xs font-semibold tracking-[0.16em] uppercase hover:bg-[#c8bde4] transition-colors am-clean-tracking"
        >
          {t.contact.form.submit}
        </button>
      </form>
    </div>
  );
}
