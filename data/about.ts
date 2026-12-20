import type { BilingualText } from '@/config/site';

export const ABOUT_IMAGES = {
  whoWeAre: '/images/about/about-who-we-are.webp',
  whatWeDo: '/images/about/about-what-we-do.webp',
  howWeWork: '/images/about/about-how-we-work.webp',
  ourCommitment: '/images/about/about-our-commitment.webp',
} as const;

export interface StackingAboutCardData {
  id: string;
  eyebrow: BilingualText;
  title: BilingualText;
  text: BilingualText;
  image: string;
  alt: BilingualText;
}

export interface StackingAboutConfig {
  intro: {
    eyebrow: BilingualText;
    heading: BilingualText;
    scrollPrompt: BilingualText;
  };
  cards: readonly StackingAboutCardData[];
  outro: {
    eyebrow: BilingualText;
    heading: BilingualText;
    buttonLabel: BilingualText;
    buttonHref: string;
  };
  a11y: {
    sectionAria: BilingualText;
    progressAria: BilingualText;
    jumpPrefix: BilingualText;
    cardConnector: BilingualText;
  };
}

export const ABOUT_STACK_CONTENT: StackingAboutConfig = {
  intro: {
    eyebrow: {
      am: 'ስለ አዲስ ሃይትስ',
      en: 'About Us',
    },
    heading: {
      am: 'ለኢትዮጵያዊ ዘመናዊ ኑሮ የተነደፉ\nየተመረጡ መኖሪያዎች።',
      en: 'Crafting Living Spaces People\nAre Proud to Call Home.',
    },
    scrollPrompt: {
      am: 'ለማየት ወደ ታች ይውረዱ',
      en: 'Scroll to explore',
    },
  },
  cards: [
    {
      id: 'who-we-are',
      eyebrow: {
        am: 'ማን ነን?',
        en: 'Who We Are',
      },
      title: {
        am: 'የቤት እና የንብረት ህልሞችን እውን እናደርጋለን።',
        en: 'Making Your Property Goals a Reality.',
      },
      text: {
        am: 'በኢትዮጵያ ውስጥ ለቤተሰቦች፣ ለነዋሪዎች እና ለባለሃብቶች ተስማሚ የሆኑ ዘመናዊ መኖሪያዎችን፣ አፓርታማዎችን እና የተረጋገጡ የንብረት እድሎችን ለማግኘት የሚያግዝ ሙያዊ የሪል እስቴት አገልግሎት ሰጪ ነን።',
        en: 'We are a dedicated Ethiopian real estate advisory connecting families, homeowners, and diaspora buyers with thoughtfully curated residential properties across Ethiopia.',
      },
      image: ABOUT_IMAGES.whoWeAre,
      alt: {
        am: 'በአረንጓዴ አካባቢ የተገነባ ዘመናዊ የኢትዮጵያ የመኖሪያ አፓርታማ ህንጻ በጠዋት ብርሃን',
        en: 'Contemporary Ethiopian travertine and bronze-glass residential apartment tower surrounded by trees in natural daylight',
      },
    },
    {
      id: 'what-we-do',
      eyebrow: {
        am: 'የምናቀርባቸው',
        en: 'What We Do',
      },
      title: {
        am: 'ቤቶች፣ አፓርታማዎች እና የንብረት እድሎች።',
        en: 'Homes, Apartments & Property Opportunities.',
      },
      text: {
        am: 'የመኖሪያ ቤቶችና አፓርታማዎች ሽያጭ፣ ለረጅም ጊዜ እና ለኮርፖሬት የሚሆኑ ኪራዮች፣ እንዲሁም አስተማማኝ የሪል እስቴት ኢንቨስትመንት ድጋፍ በአንድ ስፍራ እናቀርባለን።',
        en: 'From residential apartment and villa sales to executive rentals and structured real estate investment support, we match every client with suitable property opportunities.',
      },
      image: ABOUT_IMAGES.whatWeDo,
      alt: {
        am: 'ሰፊ የመስታወት መስኮቶች፣ የእንጨት ወለል እና ዘመናዊ የቤት እቃዎች ያሉት የአፓርታማ ሳሎን',
        en: 'Spacious contemporary Ethiopian apartment living room with floor-to-ceiling windows, timber floors, and mountain city views',
      },
    },
    {
      id: 'how-we-work',
      eyebrow: {
        am: 'አሰራራችን',
        en: 'How We Work',
      },
      title: {
        am: 'ግልጽነት። እምነት። ቁርጠኝነት።',
        en: 'Transparency. Trust. Commitment.',
      },
      text: {
        am: 'ደንበኞቻችን ያሉትን የንብረት አማራጮች በግልጽ እንዲረዱ፣ ፍላጎታቸውን በጥንቃቄ እንዲገመግሙ እና የግዥ ወይም የኪራይ ሂደቱን በእርጋታ እንዲያጠናቅቁ ከጎናቸው እንቆማለን።',
        en: 'We help clients evaluate property options clearly, align choices with their practical needs, and navigate each stage of buying or renting with transparent guidance.',
      },
      image: ABOUT_IMAGES.howWeWork,
      alt: {
        am: 'የሪል እስቴት አማካሪ ከደንበኞች ጋር የቤት ፕላን እና የመኖሪያ አማራጮችን ሲያወያይ',
        en: 'Ethiopian real estate advisor discussing residential options and architectural layouts with prospective clients in a sunlit office',
      },
    },
    {
      id: 'our-commitment',
      eyebrow: {
        am: 'ቃላችን',
        en: 'Our Commitment',
      },
      title: {
        am: 'ትክክለኛውን ቤት የማግኘት ጉዞዎን እናግዛለን።',
        en: 'Helping You Find the Right Place.',
      },
      text: {
        am: 'ከመጀመሪያው ምክክር እስከ መጨረሻው የርክክብ ቀን ድረስ ሙያዊ አገልግሎት፣ ግልጽ የሆነ መግባባት እና በደንበኛ ፍላጎት ላይ የተመሰረተ ትኩረት ለመስጠት ቁርጠኞች ነን።',
        en: 'From first consultation to final key handover, we remain committed to responsive communication, dependable follow-through, and client-centered property assistance.',
      },
      image: ABOUT_IMAGES.ourCommitment,
      alt: {
        am: 'በምሽት ፀሐይ ብርሃን የተዋበ አረንጓዴ ግቢ እና ዘመናዊ የመኖሪያ መግቢያ',
        en: 'Welcoming contemporary Ethiopian residential property entrance courtyard bathed in warm afternoon daylight',
      },
    },
  ],
  outro: {
    eyebrow: {
      am: 'ቀጣይ እርምጃ',
      en: 'Next Step',
    },
    heading: {
      am: 'ትክክለኛውን መኖሪያዎን አብረን እናግኝ።',
      en: "Let's Find Your Right Place.",
    },
    buttonLabel: {
      am: 'ያግኙን',
      en: 'Contact Us',
    },
    buttonHref: '#contact',
  },
  a11y: {
    sectionAria: {
      am: 'ስለ እኛ — የአገልግሎት እና የራዕይ ካርዶች',
      en: 'About us stacking presentation',
    },
    progressAria: {
      am: 'የካርዶች ሂደት ማሳያ',
      en: 'Card navigation progress',
    },
    jumpPrefix: {
      am: 'ወደ ካርድ',
      en: 'Jump to card',
    },
    cardConnector: {
      am: 'ከ',
      en: 'of',
    },
  },
};
