import type { BilingualText } from '@/config/site';

export interface ServiceItem {
  id: string;
  index: string;
  title: BilingualText;
  shortDescription: BilingualText;
  iconName:
    | 'Building2'
    | 'KeyRound'
    | 'ShieldCheck'
    | 'Compass'
    | 'TrendingUp'
    | 'CalendarClock';
  extendedSummary: BilingualText;
  deliverables: { am: string[]; en: string[] };
  consultationPrompt: BilingualText;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'property-sales',
    index: '01',
    title: { am: 'የንብረት ሽያጭ', en: 'Property Sales' },
    shortDescription: {
      am: 'ለመኖሪያ እና ለንግድ ንብረቶች ግዥ ሙያዊ እና ግልጽ የሽያጭ ድጋፍ።',
      en: 'Professional guidance when purchasing residential or commercial properties.',
    },
    iconName: 'Building2',
    extendedSummary: {
      am: 'ከመጀመሪያው የወለል ፕላን ምርጫ ጀምሮ እስከ የባለቤትነት ሰነድ ዝግጅት እና ርክክብ ድረስ የተሟላ የግዥ አማካሪነት አገልግሎት እንሰጣለን።',
      en: 'End-to-end representation across residence selection, floor-plate comparisons, documentation coordination, and handover.',
    },
    deliverables: {
      am: [
        'የግል የወለል ፕላን እና የብርሃን አቅጣጫ ማብራሪያ',
        'የውስጥ ዲዛይን እና የቁሳቁስ ምርጫ ምክክር',
        'ግልጽ የክፍያ እና የውል ሂደት መመሪያ',
        'ከርክክብ በፊት የጥራት ፍተሻ ድጋፍ',
      ],
      en: [
        'Private architectural floor-plan & daylight orientation briefings',
        'Interior finish selection and specification guidance',
        'Transparent milestone and documentation coordination',
        'Pre-handover walkthrough and quality inspection support',
      ],
    },
    consultationPrompt: { am: 'የንብረት ግዥ ምክክር', en: 'Property Sales Inquiry' },
  },
  {
    id: 'property-rentals',
    index: '02',
    title: { am: 'የንብረት ኪራይ', en: 'Property Rentals' },
    shortDescription: {
      am: 'ለግለሰቦች፣ ለቤተሰቦች እና ለኩባንያዎች ተስማሚ የሆኑ የኪራይ ቤቶችን ማመቻቸት።',
      en: 'Matching individuals, families, and corporate tenants with curated rental homes.',
    },
    iconName: 'KeyRound',
    extendedSummary: {
      am: 'ለረጅም ጊዜ መኖሪያም ሆነ ለኤግዚኪዩቲቭ የስራ ቆይታ ከፍላጎትዎ ጋር የሚስማሙ ዘመናዊ አፓርታማዎችን እና ቢሮዎችን በቀላሉ እናቀርባለን።',
      en: 'Tailored residential and executive placements with seamless onboarding to building concierge, security, and amenity services.',
    },
    deliverables: {
      am: [
        'ለቤተሰብ፣ ለዲፕሎማቶች እና ለድርጅቶች የተመረጡ አማራጮች',
        'በእቃ የተሟሉ ወይም ባዶ አፓርታማዎች ምርጫ',
        'ግልጽ የኪራይ ውል እና የመግቢያ ዝግጅት',
        'ሙሉ የህንጻ መገልገያዎች አጠቃቀም መብት',
      ],
      en: [
        'Curated matches for families, diplomatic staff, and executives',
        'Furnished or unfurnished turnkey residence preparation',
        'Clear lease structuring and smooth move-in coordination',
        'Full access to lounge, parking, and rooftop facilities',
      ],
    },
    consultationPrompt: { am: 'የንብረት ኪራይ ጥያቄ', en: 'Property Rentals Inquiry' },
  },
  {
    id: 'property-management',
    index: '03',
    title: { am: 'የንብረት አስተዳደር', en: 'Property Management' },
    shortDescription: {
      am: 'የንብረትዎን ጥራት እና ዋጋ የሚጠብቅ የተደራጀ የእንክብካቤ እና የአስተዳደር አገልግሎት።',
      en: 'Dedicated building stewardship, maintenance, and asset care services.',
    },
    iconName: 'ShieldCheck',
    extendedSummary: {
      am: 'በሀገር ውስጥም ሆነ በውጭ ሀገር ለሚኖሩ ባለንብረቶች የህንጻ ጥገና፣ የ24/7 ጥበቃ፣ የተከራይ አስተዳደር እና መደበኛ ሪፖርት አገልግሎት እንሰጣለን።',
      en: 'Comprehensive year-round oversight protecting architectural finishes, mechanical reliability, tenant relations, and owner peace of mind.',
    },
    deliverables: {
      am: [
        'መደበኛ የቴክኒክ፣ የኤሌክትሪክ እና የውሃ ስርዓት ጥገና',
        'የ24/7 የህንጻ ደህንነት እና የቁልፍ አስተዳደር',
        'የተከራይ ምልመላ እና ወቅታዊ የፍተሻ ሪፖርቶች',
        'የጋራ መገልገያዎች እና የጽዳት ቁጥጥር',
      ],
      en: [
        'Preventive mechanical, electrical, and finish maintenance',
        '24/7 building security, access control, and keyholding',
        'Tenant coordination and periodic condition reporting',
        'Common-area hospitality and grounds upkeep',
      ],
    },
    consultationPrompt: { am: 'የንብረት አስተዳደር ምክክር', en: 'Property Management Inquiry' },
  },
  {
    id: 'property-consultation',
    index: '04',
    title: { am: 'የንብረት ምክክር', en: 'Property Consultation' },
    shortDescription: {
      am: 'ስለ ገበያ ሁኔታ፣ የወለል ምርጫ እና የአካባቢ ተስማሚነት የባለሙያ ምክር።',
      en: 'Objective advisory on residence selection, layout efficiency, and market context.',
    },
    iconName: 'Compass',
    extendedSummary: {
      am: 'ለራስ መኖሪያ ወይም ለድርጅት አገልግሎት ትክክለኛውን ንብረት ከመምረጥዎ በፊት አጠቃላይ የአካባቢ፣ የዲዛይን እና የአጠቃቀም ምክር ያግኙ።',
      en: 'One-on-one advisory sessions comparing unit orientations, space planning, operational fees, and lifestyle suitability.',
    },
    deliverables: {
      am: [
        'የተለያዩ የቤት ዓይነቶች እና ወለሎች ንጽጽር',
        'ለአኗኗርዎ የሚስማማ የአካባቢ እና የቦታ ግምገማ',
        'የወርሃዊ ወጪዎች እና የአገልግሎት ግልጽነት',
        'በአማርኛ እና በእንግሊዝኛ ሙያዊ ድጋፍ',
      ],
      en: [
        'Side-by-side floor plan and orientation comparisons',
        'Neighborhood and lifestyle suitability assessments',
        'Clear breakdown of ongoing building stewardship standards',
        'Bilingual Amharic and English advisory support',
      ],
    },
    consultationPrompt: { am: 'የባለሙያ ምክክር ጥያቄ', en: 'Property Consultation' },
  },
  {
    id: 'investment-assistance',
    index: '05',
    title: { am: 'የኢንቨስትመንት ንብረት ድጋፍ', en: 'Investment Property Assistance' },
    shortDescription: {
      am: 'ለረጅም ጊዜ የከተማ ሪል እስቴት ኢንቨስትመንት የተደራጀ የመረጃ እና የድጋፍ አገልግሎት።',
      en: 'Structured support for long-term urban real estate acquisition and portfolio planning.',
    },
    iconName: 'TrendingUp',
    extendedSummary: {
      am: 'በኢትዮጵያ የከተማ ልማት ውስጥ ዘላቂ እሴት ያላቸውን መኖሪያዎች እና የንግድ ቦታዎች ለሚፈልጉ የሀገር ውስጥ እና የዳያስፖራ ባለሃብቶች የተዘጋጀ ድጋፍ።',
      en: 'Focused support for local and diaspora investors evaluating residential and commercial units built for enduring rental demand.',
    },
    deliverables: {
      am: [
        'የመኖሪያ እና የንግድ ንብረቶች የኢንቨስትመንት ንጽጽር',
        'ለውጭ ነዋሪ ባለሃብቶች ምቹ የርቀት ጉብኝት እና መረጃ',
        'ከግዥ በኋላ የኪራይ እና የአስተዳደር ትስስር',
        'የረጅም ጊዜ የንብረት እሴት ማቆያ መመሪያ',
      ],
      en: [
        'Comparative review of residential vs. commercial floor plates',
        'Remote briefing workflows tailored for diaspora investors',
        'Post-acquisition rental placement and management alignment',
        'Long-term asset preservation guidance',
      ],
    },
    consultationPrompt: { am: 'የኢንቨስትመንት ድጋፍ ጥያቄ', en: 'Investment Property Assistance' },
  },
  {
    id: 'property-viewing',
    index: '06',
    title: { am: 'የንብረት ጉብኝት', en: 'Property Viewing' },
    shortDescription: {
      am: 'በቀጠሮ የሚካሄድ የግል የህንጻ ጉብኝት እና የማሳያ አፓርታማ ቅኝት።',
      en: 'Personalized guided property tours and private viewing appointments.',
    },
    iconName: 'CalendarClock',
    extendedSummary: {
      am: 'በሚመችዎት ቀን እና ሰዓት ሎቢውን፣ የማሳያ መኖሪያዎችን፣ የሩፍቶፕ መገልገያዎችን እና የአካባቢውን እይታ በባለሙያ ታጅበው ይጎብኙ።',
      en: 'Private escorted walkthroughs of the arrival canopy, double-height lobby, show residences, and rooftop deck timed to your schedule.',
    },
    deliverables: {
      am: [
        'በግል ቀጠሮ የተያዘ የማሳያ ቤቶች ጉብኝት',
        'በፀሐይ ብርሃን ወይም በምሽት እይታ ሰዓት የጉብኝት ምርጫ',
        'የቁሳቁስ እና የንድፍ ናሙናዎችን በአካል መመልከት',
        'በአካል መገኘት ለማይችሉ የቪዲዮ ጉብኝት አማራጭ',
      ],
      en: [
        'Private one-on-one walkthroughs at your preferred hour',
        'Daylight or dusk viewing slots to experience city views',
        'In-person inspection of stone, timber, and glazing samples',
        'Live remote video walkthrough option for international clients',
      ],
    },
    consultationPrompt: { am: 'የንብረት ጉብኝት ቀጠሮ', en: 'Private Property Viewing' },
  },
];
