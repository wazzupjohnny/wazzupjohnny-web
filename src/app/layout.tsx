import type { Metadata, Viewport } from 'next';
import { Dela_Gothic_One, Golos_Text, JetBrains_Mono } from 'next/font/google';
import type { ReactNode } from 'react';

import { ConsoleCat } from '@/features/console-cat';
import { AUTHOR, SITE } from '@/shared/config';
import { SiteFooter } from '@/widgets/site-footer';
import { SiteHeader } from '@/widgets/site-header';
import { TabBar } from '@/widgets/tab-bar';

import { StoreProvider } from './_providers/store-provider';
import './globals.css';

const headingFont = Dela_Gothic_One({
  weight: '400',
  subsets: ['cyrillic', 'latin'],
  variable: '--font-heading',
});
const bodyFont = Golos_Text({ subsets: ['cyrillic', 'latin'], variable: '--font-body' });
const monoFont = JetBrains_Mono({
  subsets: ['cyrillic', 'latin'],
  variable: '--font-mono',
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.title, template: `%s — ${AUTHOR.name}` },
  description: SITE.description,
  authors: [{ name: AUTHOR.name, url: SITE.url }],
  openGraph: { type: 'website', locale: SITE.locale, siteName: AUTHOR.name },
  icons: {
    icon: [
      { url: '/icons/favicon.ico', sizes: '48x48' },
      { url: '/icons/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: '/icons/apple-touch-icon.png',
  },
};

export const viewport: Viewport = {
  // Нужно для отступов на iPhone с чёлкой
  viewportFit: 'cover',
  themeColor: [
    { media: '(max-width: 45rem)', color: '#ffd72b' },
    { media: '(min-width: 45.0625rem)', color: '#15161a' },
  ],
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="ru"
      data-scroll-behavior="smooth"
      className={`${headingFont.variable} ${bodyFont.variable} ${monoFont.variable}`}
    >
      <body>
        <StoreProvider>
          <SiteHeader />
          <TabBar />
          <main>{children}</main>
          <SiteFooter />
        </StoreProvider>
        <ConsoleCat />
      </body>
    </html>
  );
}
