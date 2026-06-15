import type { Metadata } from 'next';
import { Playfair_Display, Inter, Montserrat } from 'next/font/google';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import { LocalBusinessJsonLd } from '@/components/seo/JsonLd';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '700', '800'],
  variable: '--font-playfair',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-montserrat',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://trustcoreinfra.com'),
  title: {
    default: 'TrustCore Infra | Real Estate Broker in Noida Sector 18',
    template: '%s | TrustCore Infra',
  },
  description:
    'TrustCore Infra is Noida Sector 18\'s premier real estate consultant. RERA verified residential flats, luxury apartments, commercial shops and office spaces. Authorized partner for Gaur, Bhutani, Nirala, and M3M projects.',
  keywords: [
    'real estate broker Noida', 'property dealer Noida Sector 18',
    'flats in Noida', 'commercial shops Noida', 'Gaur properties Noida',
    'Bhutani projects Noida', 'Nirala estate Noida', 'M3M properties Noida',
    'TrustCore Infra', 'buy flat Noida', 'channel partner Noida', 'RERA properties Noida'
  ],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://trustcoreinfra.com',
    siteName: 'TrustCore Infra',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'TrustCore Infra Real Estate Noida' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.jpg'],
    title: 'TrustCore Infra | Real Estate Broker in Noida Sector 18',
    description: 'Premier real estate consultant in Noida offering premium residential flats & commercial shops.'
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html 
      lang="en" 
      className={`${playfair.variable} ${inter.variable} ${montserrat.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased selection:bg-gold/30 selection:text-navy dark:selection:text-gold-light min-h-screen flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <LocalBusinessJsonLd />
          <div className="flex flex-col flex-1">
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
