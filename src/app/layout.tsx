import type { Metadata } from 'next';
import './globals.css';
import CursorGlow from '@/components/ui/CursorGlow';

export const metadata: Metadata = {
  title: 'HABGEN — Next-Generation Habitational Insurance',
  description:
    'HABGEN combines 25 years of habitational expertise with advanced analytics to deliver smarter property coverage, faster.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400&family=IBM+Plex+Sans:wght@300;400;500&family=Syne:wght@700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-black text-white antialiased">
        {children}
        <CursorGlow />
      </body>
    </html>
  );
}
