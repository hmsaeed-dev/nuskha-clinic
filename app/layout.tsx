import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans, Be_Vietnam_Pro, Source_Code_Pro } from 'next/font/google';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-plus-jakarta-sans',
  display: 'swap',
});

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-be-vietnam-pro',
  display: 'swap',
});

const sourceCodePro = Source_Code_Pro({
  subsets: ['latin'],
  weight: ['600'],
  variable: '--font-source-code-pro',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://nuskha.com'),
  title: {
    default: 'Nuskha — Offline Homeopathic Clinic Software for Windows',
    template: '%s | Nuskha',
  },
  description:
    'Nuskha is a keyboard-driven homoeopathic OPD workspace for Windows. Instant patient recall, local SQL records, and zero internet required.',
  applicationName: 'Nuskha',
  keywords: [
    'homeopathic clinic software',
    'homoeopathy OPD software',
    'offline clinic software',
    'Windows clinic software',
    'homeopathic practice management',
    'patient records software',
    'Nuskha',
  ],
  authors: [{ name: 'Nuskha' }],
  creator: 'Nuskha',
  publisher: 'Nuskha',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Nuskha — Offline Homeopathic Clinic Software for Windows',
    description:
      'Keyboard-driven homoeopathic OPD, instant patient recall, and local SQL records for Windows. Zero internet required.',
    url: 'https://nuskha.com',
    siteName: 'Nuskha',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/images/opd-screen.png',
        width: 1400,
        height: 875,
        alt: 'Nuskha OPD workspace showing patient queue, visit history, and prescription panel',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nuskha — Offline Homeopathic Clinic Software for Windows',
    description:
      'Keyboard-driven homoeopathic OPD, instant patient recall, and local SQL records for Windows. Zero internet required.',
    images: ['/images/opd-screen.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    shortcut: ['/icon.svg'],
    apple: [{ url: '/apple-icon.svg', type: 'image/svg+xml' }],
  },
  category: 'medical software',
};

export const viewport: Viewport = {
  themeColor: '#044a42',
  colorScheme: 'light',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${beVietnamPro.variable} ${sourceCodePro.variable}`}
    >
      <body
        suppressHydrationWarning
        className="bg-bg-app text-text-primary font-body antialiased overflow-x-clip"
      >
        {children}
      </body>
    </html>
  );
}
