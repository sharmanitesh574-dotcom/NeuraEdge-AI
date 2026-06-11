import type { Metadata, Viewport } from 'next';
import { Inter, Instrument_Serif, JetBrains_Mono } from 'next/font/google';
import { Chatbot } from '@/components/chatbot';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-inter',
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument-serif',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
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
  openGraph: {
    type: 'website',
    locale: 'en_IN',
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
      className={`${inter.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body>
        {children}
        <Chatbot />
      </body>
    </html>
  );
}
