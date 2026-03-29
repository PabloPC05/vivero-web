import Link from 'next/link';
import { ScanLine, ArrowRight } from 'lucide-react';
import CategorySection from '@/components/catalog/CategorySection';
import CatalogCard from '@/components/catalog/CatalogCard';
import { getFeaturedProducts } from '@/lib/supabase/queries';

export default async function HomePage() {
  const featured = await getFeaturedProducts();

  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-green-700 via-green-600 to-green-800 text-white">
        <div className="max-w-6xl mx-auto px-4 py-20 sm:py-28 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 tracking-tight">
            Tu vivero, siempre contigo
          </h1>
          <p className="text-lg sm:text-xl text-green-100 max-w-2xl mx-auto mb-8">
            Identifica plantas con inteligencia artificial, descubre cómo cuidarlas y encuentra todo lo que necesitas en nuestro catálogo.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/identificador"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-green-700 font-semibold rounded-full shadow-lg hover:bg-green-50 transition-colors text-lg"
            >
              <ScanLine size={22} />
              Escanear Planta
            </Link>
            <Link
              href="/catalogo"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-white/40 text-white font-semibold rounded-full hover:bg-white/10 transition-colors text-lg"
            >
              Ver Catálogo
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
        {/* Decorative wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" className="w-full h-auto">
            <path
              d="M0 60V30C240 0 480 0 720 30C960 60 1200 60 1440 30V60H0Z"
              fill="#f0fdf4"
            />
          </svg>
        </div>
      </section>

      {/* Categories */}
      <CategorySection />

      {/* Featured products */}
      {featured.length > 0 && (
        <section className="py-12 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-gray-800">Productos destacados</h2>
              <Link
                href="/catalogo"
                className="text-green-700 font-medium hover:text-green-800 inline-flex items-center gap-1"
              >
                Ver todos <ArrowRight size={16} />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featured.map((product) => (
                <CatalogCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Scanner banner */}
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-green-600 to-green-700 rounded-3xl p-8 sm:p-12 text-white text-center">
          <ScanLine size={48} className="mx-auto mb-4 text-green-200" />
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">
            ¿No sabes qué planta tienes?
          </h2>
          <p className="text-green-100 mb-6 max-w-lg mx-auto">
            Usa nuestro identificador con inteligencia artificial. Apunta la cámara, escanea y descubre el nombre, los cuidados y los mejores productos para tu planta.
          </p>
          <Link
            href="/identificador"
            className="inline-flex items-center gap-2 px-8 py-3 bg-white text-green-700 font-semibold rounded-full hover:bg-green-50 transition-colors"
          >
            <ScanLine size={18} />
            Probar Identificador IA
          </Link>
        </div>
      </section>
    </>
  );
}
