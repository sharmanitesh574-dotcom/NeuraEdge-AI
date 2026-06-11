import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://neuraedge.ai'),
  title: {
    default: 'Neuraedge.AI — AI-engineered tools that kill manual work',
    template: '%s · Neuraedge.AI',
  },
  description:
    'Neuraedge.AI — founded by Nitesh Sharma. We solve every business problem through AI intelligence: dashboards, forecasting, ad automation, margin engines, and weekly reports for ecommerce operators.',
  keywords: [
    'AI tools', 'internal tools', 'dashboards', 'Amazon Ads automation',
    'ecommerce analytics', 'margin calculator', 'forecasting', 'Claude AI',
    'Hector AI alternative', 'India AI agency', 'Nitesh Sharma',
  ],
  authors: [{ name: 'Nitesh Sharma' }],
  creator: 'Nitesh Sharma',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://neuraedge.ai',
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
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
