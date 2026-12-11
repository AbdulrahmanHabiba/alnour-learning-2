import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'أكاديمية براعم القرآن والعربية | Kids Quran & Arabic Explorer',
  description:
    'منهج تفاعلي مزدوج اللغة (عربي - إنجليزي) لتعليم القراءة العربية والتجويد للأطفال غير الناطقين بالعربية مع أمثلة من جزء عم واختبارات سريعة.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400..900;1,9..40,400..900&family=Noto+Sans+Arabic:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
