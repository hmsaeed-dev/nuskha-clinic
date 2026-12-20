import type { Metadata } from 'next';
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
  title: 'Nuskha — 3D Interactive Product Showroom',
  description:
    'Keyboard-driven homoeopathic OPD, instant patient recall, and local SQL records for Windows. Zero internet required.',
  openGraph: {
    title: 'Nuskha — 3D Interactive Product Showroom',
    description:
      'Keyboard-driven homoeopathic OPD, instant patient recall, and local SQL records for Windows. Zero internet required.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nuskha — 3D Interactive Product Showroom',
    description:
      'Keyboard-driven homoeopathic OPD, instant patient recall, and local SQL records for Windows. Zero internet required.',
  },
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
