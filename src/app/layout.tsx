import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/inter';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/600.css';
import './globals.css';
import { site } from '@/content/site';
import { Cursor } from '@/components/Cursor';
import { Intro } from '@/components/Intro';
import { ScrollProgress } from '@/components/ScrollProgress';
import { SpaceNav } from '@/components/SpaceNav';

const TITLE = 'Llave · Autenticador TOTP soberano para empresas';
const OG_IMAGE = `${site.url}/og.jpg`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: TITLE,
  description: site.description,
  applicationName: 'Llave',
  authors: [{ name: 'Llave' }],
  keywords: [
    'TOTP',
    'autenticador',
    '2FA',
    'MFA',
    'RFC 6238',
    'Rust',
    'soberanía digital',
    'on-premise',
    'bóveda de respaldos',
  ],
  openGraph: {
    title: TITLE,
    description: site.description,
    type: 'website',
    locale: 'es_ES',
    siteName: 'Llave',
    url: site.url,
    images: [
      {
        url: OG_IMAGE,
        type: 'image/jpeg',
        width: 1200,
        height: 630,
        alt: 'Llave - Tu segundo factor, bajo tu control',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: site.description,
    images: [OG_IMAGE],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#05080F',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <Intro />
        <Cursor />
        <ScrollProgress />
        <SpaceNav />
        {children}
      </body>
    </html>
  );
}
