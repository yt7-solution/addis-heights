export const IMG_AR = 16 / 9;
export const T_END = 10;

export const SCENE_ASSETS = {
  heroExterior: 'https://res.cloudinary.com/bfeayeay/image/upload/v1797537238/hero.webp',
  mainEntrance: 'https://res.cloudinary.com/bfeayeay/image/upload/v1797537250/Entrance.webp',
  grandLobby: 'https://res.cloudinary.com/bfeayeay/image/upload/v1797537249/lobby.webp',
  luxuryResidence: 'https://res.cloudinary.com/bfeayeay/image/upload/v1797537230/Residence.webp',
  signaturePenthouse: 'https://res.cloudinary.com/bfeayeay/image/upload/v1797537249/Penthouse.webp',
  rooftop: 'https://res.cloudinary.com/bfeayeay/image/upload/v1797537250/Rooftop.webp',
  nightExterior: 'https://res.cloudinary.com/bfeayeay/image/upload/v1797537252/Finale.webp',
} as const;

export const SCENE_FILES = [
  SCENE_ASSETS.heroExterior, // 0: Hero Exterior
  SCENE_ASSETS.mainEntrance, // 1: Main Entrance
  SCENE_ASSETS.grandLobby, // 2: Grand Lobby
  SCENE_ASSETS.luxuryResidence, // 3: Luxury Residence
  SCENE_ASSETS.signaturePenthouse, // 4: Signature Penthouse
  SCENE_ASSETS.rooftop, // 5: Rooftop
  SCENE_ASSETS.nightExterior, // 6: Night Exterior
] as const;

export const SCENE_ALTS = {
  am: [
    'በምሽት አቅራቢያ ብርሃን የቆመ ዘመናዊ የኢትዮጵያ የመኖሪያ ህንጻ እና አረንጓዴ አደባባይ',
    'ዘመናዊ የመግቢያ ጣራ እና የተዋበ የፊት አደባባይ መንገድ',
    'ሰፊ እና ብርሃናማ ባለሁለት ፎቅ የሎቢ መቀበያ እና የነዋሪዎች ማረፊያ',
    'ከፍተኛ ወለል ላይ የሚገኝ የመኖሪያ ሳሎን ከሰፊ ሰገነት እና የከተማ እይታ ጋር',
    'ሰፊ ባለሁለት ከፍታ የፔንትሃውስ ሳሎን በፀሐይ መግቢያ የከተማ እይታ',
    'የከተማውን እና የተራራውን እይታ የሚያሳይ የሩፍቶፕ ኢንፊኒቲ ገንዳ እና ፓቪሊዮን',
    'በምሽት በሞቃት ብርሃን የደመቀ ዘመናዊ የከተማ መኖሪያ ህንጻ',
  ],
  en: [
    'Contemporary travertine and bronze-glass residential tower rising above tree-lined avenues',
    'Illuminated architectural arrival canopy and landscaped roundabout forecourt at the main entrance',
    'Double-height travertine and slatted timber grand lobby with concierge desk and residents lounge',
    'Sunlit luxury residence salon opening onto a private balcony above the city skyline',
    'Double-height signature penthouse living room overlooking sunset highland hills',
    'Rooftop infinity pool and timber pergola dining lounge above the golden-hour cityscape',
    'Illuminated contemporary residential tower glowing softly at twilight above the city',
  ],
} as const;

export const SCENE_NAMES = {
  am: [
    'ውጫዊ ገጽታ',
    'ዋና መግቢያ',
    'ግራንድ ሎቢ',
    'ልዩ መኖሪያ',
    'ሲግኔቸር ፔንትሃውስ',
    'ሩፍቶፕ ገንዳ',
    'የምሽት እይታ',
  ],
  en: [
    'Hero Exterior',
    'Main Entrance',
    'Grand Lobby',
    'Luxury Residence',
    'Signature Penthouse',
    'Rooftop',
    'Night Exterior',
  ],
} as const;

export function getSceneImageUrl(sceneIndex: number): string {
  return SCENE_FILES[sceneIndex] ?? SCENE_FILES[0];
}

// [t, opacity, scale, panX, panY]
// Note: Layers stack from k=0 (bottom) to k=6 (top).
// Keeping layer[k] at opacity=1 while layer[k+1] fades 0 -> 1 prevents any background bleed or blank frames.
export type LayerKey = readonly [number, number, number, number, number];

export const LAYER_KEYS: readonly (readonly LayerKey[])[] = [
  // 0: Hero Exterior
  [
    [0, 1, 1.0, 0, 0],
    [1.15, 1, 1.0, 0, 0],
    [1.8, 1, 1.32, 0, -0.14],
    [2.12, 1, 1.48, 0, -0.22],
    [2.18, 0, 1.5, 0, -0.23],
  ],
  // 1: Main Entrance
  [
    [1.68, 0, 1.18, 0, 0.06],
    [2.1, 1, 1.06, 0, -0.02],
    [2.7, 1, 1.24, 0, -0.06],
    [3.25, 1, 1.54, 0, -0.22],
    [3.55, 1, 1.66, 0, -0.28],
    [3.62, 0, 1.7, 0, -0.3],
  ],
  // 2: Grand Lobby
  [
    [3.1, 0, 1.02, 0, 0],
    [3.5, 1, 1.05, 0, 0],
    [4.25, 1, 1.14, -0.02, -0.02],
    [4.85, 1, 1.34, -0.03, -0.05],
    [4.92, 0, 1.38, -0.03, -0.06],
  ],
  // 3: Luxury Residence
  [
    [4.35, 0, 1.28, 0, -0.1],
    [4.8, 1, 1.18, 0, -0.06],
    [5.9, 1, 1.04, 0, 0],
    [6.65, 1, 1.09, -0.02, 0],
    [7.05, 1, 1.14, -0.03, 0.01],
    [7.12, 0, 1.16, -0.03, 0.01],
  ],
  // 4: Signature Penthouse
  [
    [6.48, 0, 1.06, 0, 0],
    [7.0, 1, 1.09, 0, 0],
    [8.05, 1, 1.18, -0.02, 0.03],
    [8.62, 1, 1.34, -0.03, 0.12],
    [8.68, 0, 1.36, -0.03, 0.13],
  ],
  // 5: Rooftop
  [
    [8.15, 0, 1.26, 0, -0.1],
    [8.58, 1, 1.14, 0, -0.05],
    [9.0, 1, 1.04, 0, 0],
    [9.4, 1, 1.08, 0, 0],
    [9.46, 0, 1.1, 0, 0],
  ],
  // 6: Night Exterior
  [
    [8.95, 0, 1.12, 0, 0],
    [9.35, 1, 1.04, 0, 0],
    [10, 1, 1.0, 0, 0],
  ],
];

export interface SceneTagDef {
  id: string;
  label: { am: string; en: string };
  k: number;
  u: number;
  v: number;
  inT: number;
  outT: number;
}

export const SCENE_TAGS: readonly SceneTagDef[] = [
  {
    id: 'arrival',
    label: { am: 'የግል መግቢያ', en: 'PRIVATE ARRIVAL' },
    k: 1,
    u: 0.43,
    v: 0.72,
    inT: 2.15,
    outT: 2.75,
  },
  {
    id: 'valet',
    label: { am: 'የ24/7 ቫሌት እና ፓርኪንግ', en: '24/7 VALET PARKING' },
    k: 1,
    u: 0.62,
    v: 0.83,
    inT: 2.25,
    outT: 2.75,
  },
  {
    id: 'lounge',
    label: { am: 'የነዋሪዎች ላውንጅ', en: "RESIDENTS' LOUNGE" },
    k: 2,
    u: 0.28,
    v: 0.72,
    inT: 3.6,
    outT: 4.3,
  },
  {
    id: 'concierge',
    label: { am: 'እንግዳ ተቀባይ', en: '24/7 CONCIERGE' },
    k: 2,
    u: 0.74,
    v: 0.66,
    inT: 3.72,
    outT: 4.3,
  },
  {
    id: 'l32',
    label: { am: 'ወለል 32 · መኖሪያ', en: '32 · RESIDENCE' },
    k: 3,
    u: 0.68,
    v: 0.5,
    inT: 5.55,
    outT: 6.45,
  },
  {
    id: 'panoramic',
    label: { am: 'ፓኖራሚክ ፔንትሃውስ', en: 'PANORAMIC PENTHOUSE' },
    k: 4,
    u: 0.68,
    v: 0.45,
    inT: 7.2,
    outT: 8.05,
  },
  {
    id: 'dining',
    label: { am: 'የግል መመገቢያ', en: 'PRIVATE DINING' },
    k: 5,
    u: 0.4,
    v: 0.49,
    inT: 8.62,
    outT: 9.02,
  },
  {
    id: 'pool',
    label: { am: 'ኢንፊኒቲ ገንዳ', en: 'INFINITY POOL' },
    k: 5,
    u: 0.58,
    v: 0.66,
    inT: 8.68,
    outT: 9.02,
  },
];
