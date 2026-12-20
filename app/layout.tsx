import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'አዲስ ሃይትስ | Addis Heights Residences',
  description:
    'Addis Heights Residences — Contemporary Ethiopian luxury residences, apartments, villas, and commercial spaces in Addis Ababa. Bilingual Amharic and English showcase.',
  openGraph: {
    title: 'አዲስ ሃይትስ | Addis Heights Residences',
    description:
      'Contemporary Ethiopian luxury residences, apartments, villas, and commercial spaces. Bilingual Amharic and English real estate experience.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'አዲስ ሃይትስ | Addis Heights Residences',
    description:
      'Contemporary Ethiopian luxury residences, apartments, villas, and commercial spaces.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="am">
      <head>
        <link rel="icon" href="data:," />
        <link rel="preconnect" href="https://res.cloudinary.com" crossOrigin="anonymous" />
        <link
          rel="preload"
          as="image"
          href="https://res.cloudinary.com/bfeayeay/image/upload/v1797537238/hero.webp"
          fetchPriority="high"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700&family=Noto+Sans+Ethiopic:wght@300;400;500;600;700&family=Noto+Serif+Ethiopic:wght@400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="bg-[#1d2f57] text-white antialiased selection:bg-[#b9acd8] selection:text-[#1f2f5c]">
        {children}
      </body>
    </html>
  );
}
