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

export const metadata: Metadata = {
  title: 'Llave · Autenticador TOTP soberano para empresas',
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
    title: 'Llave · Autenticador TOTP soberano para empresas',
    description: site.description,
    type: 'website',
    locale: 'es_ES',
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
