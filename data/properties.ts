import type { BilingualText } from '@/config/site';

export type PropertyCategory =
  | 'All'
  | 'Sale'
  | 'Rent'
  | 'Luxury'
  | 'Villa'
  | 'Commercial'
  | 'Development';

export interface PropertyListing {
  id: string;
  category: Exclude<PropertyCategory, 'All'>;
  name: BilingualText;
  level: BilingualText;
  location: BilingualText;
  propertyType: BilingualText;
  bedrooms: number;
  bathrooms: number;
  areaSqm: number;
  terraceSqm: number;
  priceLabel: BilingualText;
  sceneIndex: number;
  heroRideTime: number;
  shortDescription: BilingualText;
  architecturalOverview: BilingualText;
  highlights: { am: string[]; en: string[] };
  demonstrationNotice: BilingualText;
}

export const PROPERTIES: PropertyListing[] = [
  {
    id: 'three-bedroom-sale',
    category: 'Sale',
    name: {
      am: 'ባለ ሶስት መኝታ የከተማ አፓርታማ',
      en: 'Three-Bedroom Sky Apartment',
    },
    level: { am: 'ወለል 32', en: 'Level 32' },
    location: {
      am: 'ማዕከላዊ ከፍታ ዞን (የማሳያ አካባቢ)',
      en: 'Central Urban Corridor (Demo Area)',
    },
    propertyType: {
      am: 'ለሽያጭ አፓርታማ',
      en: 'Apartment for Sale',
    },
    bedrooms: 3,
    bathrooms: 3,
    areaSqm: 245,
    terraceSqm: 34,
    priceLabel: {
      am: '38,500,000 ብር (ማሳያ)',
      en: 'ETB 38,500,000 (Demo)',
    },
    sceneIndex: 3,
    heroRideTime: 6.1,
    shortDescription: {
      am: 'ሰፊ የመስታወት በረንዳ፣ ዘመናዊ የድንጋይ ግድግዳ እና ከጠዋት እስከ ምሽት የተፈጥሮ ብርሃን ያለው ባለ 3 መኝታ መኖሪያ።',
      en: 'Corner three-bedroom residence featuring floor-to-ceiling glazing, warm oak floors, stone wall detailing, and panoramic city skyline views.',
    },
    architecturalOverview: {
      am: 'በ32ኛው ወለል ላይ የሚገኘው ይህ ባለ ሶስት መኝታ አፓርታማ የድምጽ መከላከያ መስታወትን ከተመረጠ የእንጨት ስራ እና ሰፊ በረንዳ ጋር በማጣመር ለቤተሰብ ምቹ ኑሮን ይሰጣል።',
      en: 'Elevated on Level 32, this residence pairs acoustic triple-glazing with bespoke timber millwork, a separate service entrance, and a cantilevered viewing balcony.',
    },
    highlights: {
      am: [
        'የግል ሊፍት መግቢያ እና 2 የተመደቡ የፓርኪንግ ቦታዎች',
        '34 m² ሰፊ የከተማ እይታ በረንዳ',
        'ዘመናዊ ዋና እና ባህላዊ ማብሰያ ክፍል',
        '24/7 የጥበቃ እና የእንግዳ ተቀባይ አገልግሎት',
      ],
      en: [
        'Private elevator lobby & two dedicated underground parking bays',
        '34 m² shaded balcony overlooking the urban skyline',
        'Dual primary and traditional preparation kitchen layout',
        '24/7 concierge reception and backup power infrastructure',
      ],
    },
    demonstrationNotice: {
      am: 'የምዕራፍ 1 የማሳያ መረጃ — ዋጋዎች እና አካባቢዎች ለምሳሌነት የቀረቡ ናቸው።',
      en: 'Illustrative Phase 1 demonstration specification and pricing.',
    },
  },
  {
    id: 'panoramic-penthouse',
    category: 'Luxury',
    name: {
      am: 'ፓኖራሚክ ሰሚት ፔንትሃውስ',
      en: 'Panoramic Summit Penthouse',
    },
    level: { am: 'ወለል 48', en: 'Level 48' },
    location: {
      am: 'የላይኛው ከፍታ ዲስትሪክት (ማሳያ)',
      en: 'Highland Ridge District (Demo)',
    },
    propertyType: {
      am: 'ልዩ የቅንጦት መኖሪያ',
      en: 'Luxury Residence',
    },
    bedrooms: 4,
    bathrooms: 4,
    areaSqm: 410,
    terraceSqm: 68,
    priceLabel: {
      am: 'ዋጋ በጥያቄ',
      en: 'Price on Request',
    },
    sceneIndex: 5,
    heroRideTime: 8.8,
    shortDescription: {
      am: 'ከሩፍቶፕ መዋኛ ገንዳው በታች የሚገኝ፣ 360° የአዲስ አበባ እይታ ያለው ሙሉ ወለል የሚሸፍን ልዩ መኖሪያ።',
      en: 'Full-floor flagship penthouse directly beneath the rooftop deck, designed for panoramic 360-degree highland vistas.',
    },
    architecturalOverview: {
      am: 'ሙሉውን 48ኛ ወለል የሚሸፍነው ፔንትሃውስ ሰፊ የእንግዳ መቀበያ፣ የግል መመገቢያ፣ የስራ ክፍል እና ቀጥታ ወደ ሩፍቶፕ የመዝናኛ ወለል መዳረሻ አለው።',
      en: 'Spanning the entire 48th floor plate, this residence includes dual reception salons, formal dining for twelve, a private study, and priority rooftop pavilion access.',
    },
    highlights: {
      am: [
        '410 m² ሙሉ ወለል ከ68 m² የምሽት እይታ ሰገነት ጋር',
        'ለ12 ሰዎች የተዘጋጀ የግል መመገቢያ አዳራሽ',
        'የተሟላ የስራ ቢሮ እና የቤተሰብ ሳሎን',
        'ቀጥታ ወደ ሩፍቶፕ ገንዳ እና ላውንጅ መዳረሻ',
      ],
      en: [
        '410 m² full-floor plan with 68 m² sunset terrace',
        'Formal entertaining gallery & dining salon for twelve',
        'Dedicated home executive office and family lounge',
        'Priority private lift access to the rooftop infinity pool',
      ],
    },
    demonstrationNotice: {
      am: 'ዋጋ በጥያቄ የሚቀርብ የምዕራፍ 1 የማሳያ ፕሮፋይል።',
      en: 'Illustrative Phase 1 flagship penthouse profile; pricing available on inquiry.',
    },
  },
  {
    id: 'executive-rental',
    category: 'Rent',
    name: {
      am: 'ባለ ሁለት መኝታ የኤግዚኪዩቲቭ አፓርታማ',
      en: 'Executive Two-Bedroom Suite',
    },
    level: { am: 'ወለል 18', en: 'Level 18' },
    location: {
      am: 'ዲፕሎማቲክ ኮሪደር ዞን (ማሳያ)',
      en: 'Diplomatic Corridor Zone (Demo)',
    },
    propertyType: {
      am: 'ለኪራይ አፓርታማ',
      en: 'Apartment for Rent',
    },
    bedrooms: 2,
    bathrooms: 2,
    areaSqm: 165,
    terraceSqm: 20,
    priceLabel: {
      am: 'ዋጋ በጥያቄ',
      en: 'Price on Request',
    },
    sceneIndex: 4,
    heroRideTime: 7.4,
    shortDescription: {
      am: 'ለዲፕሎማቶች እና ለስራ ኃላፊዎች በሚመች መልኩ የተሟላ፣ 24/7 እንግዳ ተቀባይ እና የፓርኪንግ አገልግሎት ያለው የኪራይ መኖሪያ።',
      en: 'Turnkey two-bedroom apartment ideal for diplomatic and executive residency, complete with full concierge and building amenities.',
    },
    architecturalOverview: {
      am: 'በምቾት እና በጸጥታ የተገነባው ይህ ባለ 2 መኝታ አፓርታማ ሙሉ የቤት እቃ አማራጭ፣ ፈጣን ኢንተርኔት እና ቀጥታ የሎቢ አገልግሎት ይዟል።',
      en: 'Configured for effortless long-term or corporate leasing, offering furnished or unfurnished handover, fiber-ready infrastructure, and 24/7 lobby support.',
    },
    highlights: {
      am: [
        'ለረጅም ጊዜ ወይም ለኮርፖሬት ኪራይ የተዘጋጀ',
        'የተሟላ የመገልገያ ገንዳ እና ላውንጅ አገልግሎት',
        'ተጠባባቂ ጀነሬተር እና የተጣራ የውሃ ስርዓት',
        'የተጠበቀ የምድር ውስጥ ፓርኪንግ',
      ],
      en: [
        'Flexible annual or corporate lease structuring',
        'Full resident access to lounge and rooftop amenities',
        'Continuous backup power and filtered water systems',
        'Secured underground parking and 24/7 security',
      ],
    },
    demonstrationNotice: {
      am: 'የምዕራፍ 1 የኪራይ ማሳያ ዝርዝር — የኪራይ ዋጋ በጥያቄ ይገለጻል።',
      en: 'Illustrative Phase 1 rental demonstration listing.',
    },
  },
  {
    id: 'courtyard-villa',
    category: 'Villa',
    name: {
      am: 'የአትክልት ስፍራ ዘመናዊ ቪላ',
      en: 'Highland Courtyard Residence Villa',
    },
    level: { am: 'የምድር አደባባይ ዞን', en: 'Garden Pavilion Zone' },
    location: {
      am: 'አረንጓዴ መኖሪያ ዞን (ማሳያ)',
      en: 'Green Terrace Precinct (Demo)',
    },
    propertyType: {
      am: 'ዘመናዊ ቪላ',
      en: 'Villa',
    },
    bedrooms: 4,
    bathrooms: 4,
    areaSqm: 380,
    terraceSqm: 95,
    priceLabel: {
      am: 'ዋጋ በጥያቄ',
      en: 'Price on Request',
    },
    sceneIndex: 1,
    heroRideTime: 2.3,
    shortDescription: {
      am: 'የግል አትክልት ግቢ፣ ሰፊ የቤተሰብ ሳሎን እና የህንጻውን ሙሉ የደህንነትና የመገልገያ ጥቅሞች የሚያጣምር ዘመናዊ ቪላ።',
      en: 'Private garden-level courtyard villa combining standalone family privacy with direct access to the tower’s security and concierge.',
    },
    architecturalOverview: {
      am: 'ለቤተሰብ ሰፊ ቦታ የሚፈልጉ ነዋሪዎች የተነደፈው ይህ ቪላ ከህንጻው አረንጓዴ ግቢ ጋር የተገናኘ የግል በረንዳ እና ባለ 4 መኝታ ክፍሎች አሉት።',
      en: 'Designed for families desiring grounded outdoor living alongside managed tower hospitality, featuring private landscaped terraces and double-height living spaces.',
    },
    highlights: {
      am: [
        'የግል የአትክልት ግቢ እና የቤተሰብ መሰብሰቢያ በረንዳ',
        'ለአገልግሎት ሰራተኞች የተለየ ክፍል እና መግቢያ',
        'የግል የተሸፈነ የመኪና ማቆሚያ',
        'የህንጻው የጥበቃ እና የጥገና አገልግሎት አካል',
      ],
      en: [
        'Private landscaped courtyard and outdoor entertaining deck',
        'Separate service quarters and dedicated utility access',
        'Private covered garage bay with EV charging readiness',
        'Full inclusion in 24/7 estate security and maintenance',
      ],
    },
    demonstrationNotice: {
      am: 'የምዕራፍ 1 የቪላ ጽንሰ-ሀሳብ ማሳያ።',
      en: 'Illustrative Phase 1 villa concept specification.',
    },
  },
  {
    id: 'podium-commercial',
    category: 'Commercial',
    name: {
      am: 'የሎቢ ደረጃ የንግድ እና የቢሮ ቦታ',
      en: 'Podium Gallery & Executive Suite',
    },
    level: { am: 'ወለል 01 – 02', en: 'Levels 01 – 02' },
    location: {
      am: 'ዋና የንግድ መንገድ (ማሳያ)',
      en: 'Boulevard Frontage (Demo)',
    },
    propertyType: {
      am: 'የንግድ ንብረት',
      en: 'Commercial Property',
    },
    bedrooms: 0,
    bathrooms: 2,
    areaSqm: 290,
    terraceSqm: 24,
    priceLabel: {
      am: 'ዋጋ በጥያቄ',
      en: 'Price on Request',
    },
    sceneIndex: 2,
    heroRideTime: 3.9,
    shortDescription: {
      am: 'ለባንክ ቅርንጫፎች፣ ለኩባንያ ዋና ቢሮዎች ወይም ለልዩ መደብሮች የሚሆን ከፍተኛ ጣራ ያለው የመስታወት ፊት ለፊት የንግድ ቦታ።',
      en: 'Double-height street-facing commercial space engineered for flagship corporate offices, architectural showrooms, or boutique banking.',
    },
    architecturalOverview: {
      am: 'በቀጥታ ከዋናው መንገድ የሚታይ ባለሁለት ፎቅ መስታወት ያለው የንግድ ቦታ፤ ለእንግዶች የተለየ ፓርኪንግ እና የራሱ መግቢያ ያለው።',
      en: 'Commanding double-height glass frontage along the arrival promenade with dedicated visitor parking, separate service loading, and customizable open floor plates.',
    },
    highlights: {
      am: [
        '5.5 ሜትር ከፍታ ያለው የመስታወት ፊት ለፊት',
        'ከመኖሪያ ክፍሎች የተለየ የንግድ መግቢያ',
        'ለእንግዶች የተዘጋጀ የፓርኪንግ ቦታ',
        'ለቢሮ ወይም ለሾውሩም በቀላሉ የሚስተካከል ወለል',
      ],
      en: [
        '5.5-meter double-height glazing with strong street visibility',
        'Dedicated commercial entry separate from residential lifts',
        'Allocated visitor parking bays along arrival forecourt',
        'Column-free modular floor plate for custom fit-out',
      ],
    },
    demonstrationNotice: {
      am: 'የምዕራፍ 1 የንግድ ንብረት ማሳያ ዝርዝር።',
      en: 'Illustrative Phase 1 commercial space specification.',
    },
  },
  {
    id: 'new-development-phase',
    category: 'Development',
    name: {
      am: 'አዲስ ሃይትስ አዲስ ፕሮጀክት ስብስብ',
      en: 'Addis Heights New Development Collection',
    },
    level: { am: 'ወለል 08 – 42', en: 'Levels 08 – 42' },
    location: {
      am: 'የከተማ ልማት ዞን (ማሳያ)',
      en: 'Urban Growth Corridor (Demo)',
    },
    propertyType: {
      am: 'አዲስ ልማት ፕሮጀክት',
      en: 'New Development',
    },
    bedrooms: 3,
    bathrooms: 3,
    areaSqm: 210,
    terraceSqm: 28,
    priceLabel: {
      am: '29,000,000 ብር ጀምሮ (ማሳያ)',
      en: 'From ETB 29,000,000 (Demo)',
    },
    sceneIndex: 0,
    heroRideTime: 0,
    shortDescription: {
      am: 'በቀጣይ ምዕራፍ የሚቀርቡ ባለ 1፣ 2 እና 3 መኝታ ዘመናዊ አፓርታማዎች ለቅድመ ምዝገባ እና ለኢንቨስትመንት የቀረበ ስብስብ።',
      en: 'Upcoming collection of one- to three-bedroom urban residences featuring structured payment milestones and architectural finish options.',
    },
    architecturalOverview: {
      am: 'ለሀገር ውስጥ እና ለውጭ ነዋሪ ባለሃብቶች የተዘጋጀው ይህ አዲስ የግንባታ ፕሮጀክት የተለያዩ የክፍያ አማራጮችን እና ዘመናዊ የመኖሪያ ደረጃን ይዞ ይቀርባል።',
      en: 'Conceived for local homeowners and diaspora investors seeking long-term urban value, offering flexible interior packages and staged development updates.',
    },
    highlights: {
      am: [
        'ባለ 1፣ 2 እና 3 መኝታ የወለል ፕላን አማራጮች',
        'በግንባታ ሂደት ላይ የተመሰረተ ግልጽ የክፍያ መርሃ ግብር (ማሳያ)',
        'ዘመናዊ የኢነርጂ ቆጣቢ ንድፍ',
        'ሙሉ የንብረት አስተዳደር ድጋፍ አማራጭ',
      ],
      en: [
        'Choice of 1-, 2-, and 3-bedroom residence layouts',
        'Milestone-structured acquisition schedule (Demonstration)',
        'High-efficiency thermal glazing and rainwater harvesting concept',
        'Optional post-handover rental management onboarding',
      ],
    },
    demonstrationNotice: {
      am: 'የምዕራፍ 1 አዲስ ፕሮጀክት ማሳያ መረጃ — እውነተኛ የሽያጭ ውሎችን አይወክልም።',
      en: 'Illustrative Phase 1 new development concept; non-binding demonstration data.',
    },
  },
];
