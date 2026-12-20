import type { BilingualText } from '@/config/site';

export interface AmenityItem {
  id: string;
  title: BilingualText;
  subtitle: BilingualText;
  description: BilingualText;
  sceneIndex: number;
  floorLevel: BilingualText;
}

export const AMENITIES: AmenityItem[] = [
  {
    id: 'residents-lounge',
    title: { am: 'የነዋሪዎች ላውንጅ', en: "Residents' Lounge" },
    subtitle: { am: 'ባለሁለት ፎቅ የሎቢ ማረፊያ', en: 'Double-Height Salon & Library' },
    description: {
      am: 'ዘመናዊ የእንጨት ጣራ፣ የድንጋይ ግድግዳ እና የተረጋጋ መቀመጫዎች ለነዋሪዎች እና ለእንግዶች የተዘጋጀ።',
      en: 'Sculpted timber acoustics, honed stone surfaces, and serene seating lounges reserved for residents and guests.',
    },
    sceneIndex: 2,
    floorLevel: { am: 'ወለል 01', en: 'Level 01' },
  },
  {
    id: 'infinity-pool',
    title: { am: 'ሩፍቶፕ ኢንፊኒቲ ገንዳ', en: 'Rooftop Infinity Pool' },
    subtitle: { am: 'የከተማ እይታ መዋኛ ወለል', en: 'Skyline Pool & Terrace Deck' },
    description: {
      am: 'በከተማው አናት ላይ የሚገኝ እና በምሽት የሚያምር እይታ የሚሰጥ ሞቃት የሩፍቶፕ መዋኛ ገንዳ።',
      en: 'Temperature-balanced rooftop horizon pool framed by timber decking and glowing twilight views over the city.',
    },
    sceneIndex: 5,
    floorLevel: { am: 'ሩፍቶፕ', en: 'Rooftop Deck' },
  },
  {
    id: 'private-dining',
    title: { am: 'የግል መመገቢያ እና ፓቪሊዮን', en: 'Private Dining Pavilion' },
    subtitle: { am: 'ለቤተሰብ እና ለእንግዶች', en: 'Residents’ Sky Dining' },
    description: {
      am: 'ከሩፍቶፕ ገንዳው አጠገብ ለቤተሰብ ግብዣዎች እና ለልዩ የንግድ ስብሰባዎች የተዘጋጀ የመስታወት አዳራሽ።',
      en: 'Glass-enclosed rooftop pavilion tailored for private family celebrations, executive dinners, and evening gatherings.',
    },
    sceneIndex: 5,
    floorLevel: { am: 'ሩፍቶፕ', en: 'Rooftop Deck' },
  },
  {
    id: 'concierge',
    title: { am: 'የ24/7 እንግዳ ተቀባይ', en: '24/7 Concierge' },
    subtitle: { am: 'ሙሉ ጊዜ የደንበኞች አገልግሎት', en: 'Round-the-Clock Desk' },
    description: {
      am: 'የእንግዳ መቀበያ፣ የጥበቃ ቁጥጥር፣ የመልዕክት አደራረስ እና የዕለት ተዕለት የቤት አገልግሎት ድጋፍ።',
      en: 'Dedicated lobby hospitality, visitor coordination, parcel stewardship, and continuous building security.',
    },
    sceneIndex: 2,
    floorLevel: { am: 'ወለል 01', en: 'Level 01' },
  },
  {
    id: 'valet-parking',
    title: { am: 'የግል ቫሌት እና ፓርኪንግ', en: 'Private Valet & EV Parking' },
    subtitle: { am: 'የመግቢያ ጣራ እና የምድር ውስጥ ፓርኪንግ', en: 'Arrival Canopy & Secured Bays' },
    description: {
      am: 'ከዝናብ እና ከፀሐይ የሚከላከል ሰፊ የመግቢያ ጣራ እና የኤሌክትሪክ መኪና መሙያ ዝግጁ የሆነ የምድር ውስጥ ፓርኪንግ።',
      en: 'Sheltered timber-and-stone arrival canopy leading to secured underground resident bays with EV charging readiness.',
    },
    sceneIndex: 1,
    floorLevel: { am: 'ምድር መግቢያ', en: 'Arrival Canopy' },
  },
  {
    id: 'panoramic-views',
    title: { am: 'የከተማ ፓኖራማ እይታ', en: 'Panoramic City Views' },
    subtitle: { am: '360° የብርሃን እና የከተማ እይታ', en: 'Unobstructed Skyline Horizons' },
    description: {
      am: 'በከፍተኛ ወለሎች ላይ ከጠዋት ፀሐይ እስከ የከተማው የምሽት መብራቶች ድረስ ሰፊ እይታ የሚሰጡ መስኮቶች።',
      en: 'Engineered structural glass spans rising forty-eight levels above the city for sunrise light and evening skyline vistas.',
    },
    sceneIndex: 3,
    floorLevel: { am: 'ወለል 18 – 48', en: 'Levels 18 – 48' },
  },
];
