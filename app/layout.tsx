import type { Metadata, Viewport } from 'next';
import { Geist, Fraunces, JetBrains_Mono } from 'next/font/google';
import { ContactPanel } from '@/components/contact-panel';
import { SmoothScroll } from '@/components/smooth-scroll';
import { ScrollProgress } from '@/components/scroll-progress';
import { SITE_URL } from '@/lib/site';
import './globals.css';

const geist = Geist({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-geist',
  display: 'swap',
});

const fraunces = Fraunces({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-fraunces',
  display: 'swap',
  axes: ['opsz', 'SOFT'],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Neuraedge.AI — AI-engineered tools that kill manual work',
    template: '%s · Neuraedge.AI',
  },
  description:
    'Neuraedge.AI — founded by Nitesh Sharma. We solve every business problem through AI intelligence: dashboards, forecasting, ad automation, margin engines, and weekly reports for ecommerce operators.',
  keywords: [
    'AI tools', 'internal tools', 'dashboards', 'Amazon Ads automation',
    'ecommerce analytics', 'margin calculator', 'forecasting', 'Claude AI',
    'India AI agency', 'Nitesh Sharma',
  ],
  authors: [{ name: 'Nitesh Sharma' }],
  creator: 'Nitesh Sharma',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_URL,
    title: 'Neuraedge.AI — AI-engineered tools that kill manual work',
    description: 'Dashboards, forecasts, ad automation, margin engines and weekly reports for ecommerce operators. Built with Claude. Shipped in weeks.',
    siteName: 'Neuraedge.AI',
    images: [{ url: '/og-image.svg', width: 1200, height: 630, alt: 'Neuraedge.AI' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Neuraedge.AI',
    description: 'AI-engineered tools that kill manual work.',
    images: ['/og-image.svg'],
  },
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
    apple: '/favicon.svg',
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#f7f4ec',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${fraunces.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <SmoothScroll />
        <ScrollProgress />
        {children}
        <ContactPanel />
      </body>
    </html>
  );
}
