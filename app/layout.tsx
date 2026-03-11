import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title:       'Maridom Event Center | Ota, Ogun State',
  description: 'Premier event venue in Ota, Ogun State. Host weddings, birthdays, corporate events, and more at Maridom Event Center — spacious, beautiful, and easy to locate.',
  keywords:    'event center Ota, wedding venue Ogun State, Maridom Event Center, event hall Ota, birthday venue Nigeria',
  openGraph: {
    title:       'Maridom Event Center | Ota, Ogun State',
    description: 'Your perfect celebration starts here. Spacious hall, ample parking, 100–150 guest capacity.',
    type:        'website',
    locale:      'en_NG',
    siteName:    'Maridom Event Center',
  },
  twitter: {
    card:        'summary_large_image',
    title:       'Maridom Event Center',
    description: 'Premier event venue in Ota, Ogun State, Nigeria.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400&family=Jost:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}