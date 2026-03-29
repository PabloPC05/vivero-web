import type { Metadata } from 'next';
import { Playfair_Display, DM_Sans } from 'next/font/google';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: {
    default: 'Dependiente Virtual | Tu Vivero Online',
    template: '%s | Dependiente Virtual',
  },
  description:
    'Identifica plantas con IA, explora nuestro catálogo y encuentra todo lo que necesitas para tu jardín.',
  keywords: ['vivero', 'plantas', 'jardinería', 'identificador de plantas', 'macetas', 'sustratos'],
  openGraph: {
    title: 'Dependiente Virtual',
    description: 'Tu asistente de plantas inteligente',
    type: 'website',
    locale: 'es_ES',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.Node;
}) {
  return (
    <html lang="es" className={`${playfair.variable} ${dmSans.variable}`}>
      <body className="min-h-dvh flex flex-col bg-background font-sans antialiased text-foreground">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
