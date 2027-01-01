import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans, Be_Vietnam_Pro, Source_Code_Pro } from 'next/font/google';
import {
  AUTHOR,
  GITHUB_URL,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
} from '@/lib/site';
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

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: SITE_NAME,
  description: SITE_DESCRIPTION,
  applicationCategory: 'MedicalApplication',
  operatingSystem: 'Windows',
  url: SITE_URL,
  sameAs: [GITHUB_URL, AUTHOR.github],
  author: {
    '@type': 'Person',
    name: AUTHOR.name,
    url: AUTHOR.url,
    sameAs: [AUTHOR.github],
  },
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    'homeopathic clinic software',
    'homoeopathy OPD software',
    'offline clinic software',
    'homoeopathic repertory',
    'Urdu symptom search',
    'Windows clinic software',
    'homeopathic practice management',
    'patient records software',
    'Nuskha',
  ],
  authors: [{ name: AUTHOR.name, url: AUTHOR.url }],
  creator: AUTHOR.name,
  publisher: AUTHOR.name,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: SITE_NAME,
    locale: 'en_US',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    // Image intentionally omitted: app/opengraph-image.tsx generates the
    // branded card automatically for every route that does not override it.
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    // Falls back to og:image produced by app/opengraph-image.tsx.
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
    // Apple touch icons must be PNG/JPG — SVG is not supported by iOS.
    apple: [{ url: '/apple-icon.png', type: 'image/png' }],
  },
  category: 'medical software',
};

export const viewport: Viewport = {
  themeColor: '#044a42',
  colorScheme: 'light',
  viewportFit: 'cover',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${beVietnamPro.variable} ${sourceCodePro.variable}`}
    >
      <body
        suppressHydrationWarning
        className="bg-bg-app text-text-primary font-body antialiased"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
