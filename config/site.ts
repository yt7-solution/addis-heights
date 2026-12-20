export type Locale = 'am' | 'en';

export interface BilingualText {
  am: string;
  en: string;
}

export const SITE_CONFIG = {
  brandName: {
    am: 'አዲስ ሃይትስ',
    en: 'ADDIS HEIGHTS',
  } satisfies BilingualText,
  brandFullName: {
    am: 'አዲስ ሃይትስ መኖሪያዎች',
    en: 'Addis Heights Residences',
  } satisfies BilingualText,
  tagline: {
    am: 'ዘመናዊ የኢትዮጵያ የከተማ መኖሪያ',
    en: 'Contemporary Ethiopian Urban Living',
  } satisfies BilingualText,
  currency: {
    am: 'ብር',
    en: 'ETB',
  } satisfies BilingualText,
  priceOnRequest: {
    am: 'ዋጋ በጥያቄ',
    en: 'Price on Request',
  } satisfies BilingualText,
  colors: {
    navy: '#294477',
    periwinkle: '#475787',
    lavender: '#b9acd8',
    mist: '#e8e7ee',
    inkOnLavender: '#1f2f5c',
    pageBg: '#1d2f57',
    stageBg: '#24396b',
  },
  contact: {
    galleryAddress: {
      am: 'ማሳያ ቢሮ — አዲስ አበባ፣ ኢትዮጵያ (የማሳያ አድራሻ)',
      en: 'Sales & Viewing Gallery — Addis Ababa, Ethiopia (Demo Address)',
    },
    phone: '+251 11 000 0000',
    email: 'info@addisheights.example',
    hours: {
      am: 'በየቀኑ · ከጠዋቱ 3:00 – ከሰዓት 12:00 (በቀጠሮ)',
      en: 'Daily · 09:00 – 18:00 (By Appointment)',
    },
    demoNote: {
      am: 'የምዕራፍ 1 የማሳያ መረጃ — ከመጀመሩ በፊት በእውነተኛ መረጃ ይተካል',
      en: 'Phase 1 Demonstration Contact Details — Editable Before Launch',
    },
  },
  socials: [
    { label: { am: 'ኢንስታግራም', en: 'Instagram' }, href: '#contact' },
    { label: { am: 'ሊንክድኢን', en: 'LinkedIn' }, href: '#contact' },
    { label: { am: 'ቴሌግራም', en: 'Telegram' }, href: '#contact' },
  ],
  navLinks: [
    { targetId: 'properties', label: { am: 'መኖሪያዎች', en: 'Properties' } },
    { targetId: 'services', label: { am: 'አገልግሎቶች', en: 'Services' } },
    { targetId: 'about', label: { am: 'ስለ እኛ', en: 'About' } },
    { targetId: 'amenities', label: { am: 'መገልገያዎች', en: 'Amenities' } },
    { targetId: 'location', label: { am: 'አካባቢ', en: 'Location' } },
    { targetId: 'contact', label: { am: 'ያግኙን', en: 'Contact' } },
  ],
} as const;
