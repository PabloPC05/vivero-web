import type { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import './globals.css';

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
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="min-h-dvh flex flex-col bg-green-50 font-sans antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
