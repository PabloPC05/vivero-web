import Link from 'next/link';
import { ArrowRight, Leaf, Sparkles, ScanLine, Truck, ShieldCheck, MessageCircle } from 'lucide-react';
import CategorySection from '@/components/catalog/CategorySection';
import CatalogCard from '@/components/catalog/CatalogCard';
import { getFeaturedProducts } from '@/lib/supabase/queries';
import MotionWrapper from '@/components/ui/MotionWrapper';

export default async function HomePage() {
  const featured = await getFeaturedProducts();

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden min-h-[85vh] flex items-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
            alt="Vivero"
            className="h-full w-full object-cover scale-105 animate-subtle-zoom"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
        </div>

        <div className="relative z-10 container mx-auto px-4 lg:px-8 pt-20">
          <MotionWrapper
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/20 backdrop-blur-md border border-white/20 px-4 py-1.5 text-xs font-bold text-white mb-6 uppercase tracking-wider">
              <Leaf className="h-3.5 w-3.5" />
              Tu vivero de confianza
            </span>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-6">
              Tu vivero,{' '}
              <span className="italic font-normal text-secondary drop-shadow-sm">siempre contigo</span>
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-10 max-w-xl leading-relaxed font-sans">
              Descubre una selección única de plantas, flores y accesorios para transformar tu hogar en un oasis natural.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/catalogo"
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-bold text-white shadow-xl hover:bg-primary/90 transition-all active:scale-95"
              >
                Explorar Catálogo
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/identificador"
                className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/30 px-8 py-4 text-sm font-bold text-white hover:bg-white/20 transition-all active:scale-95"
              >
                <ScanLine className="h-4 w-4" />
                Identificar Planta
              </Link>
            </div>
          </MotionWrapper>
        </div>

        {/* Decorative Wave */}
        <div className="absolute bottom-0 left-0 right-0 z-10">
          <svg viewBox="0 0 1440 120" fill="none" className="w-full h-auto translate-y-[1px]">
            <path
              d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"
              className="fill-background"
            />
          </svg>
        </div>
      </section>

      {/* Trust Bar (Perks) */}
      <section className="relative z-20 -mt-8 px-4">
        <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-elevated border border-border p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-accent flex items-center justify-center text-primary shrink-0">
              <Truck size={24} />
            </div>
            <div>
              <h4 className="font-bold text-foreground font-display">Envío Gratuito</h4>
              <p className="text-sm text-muted-foreground">En pedidos locales +30€</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
              <ShieldCheck size={24} />
            </div>
            <div>
              <h4 className="font-bold text-foreground font-display">Garantía Verde</h4>
              <p className="text-sm text-muted-foreground">30 días de protección</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
              <MessageCircle size={24} />
            </div>
            <div>
              <h4 className="font-bold text-foreground font-display">Asesoría Experta</h4>
              <p className="text-sm text-muted-foreground">Ayuda personalizada</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <CategorySection />

      {/* Featured products */}
      <section className="py-20 lg:py-28 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <MotionWrapper
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 text-primary font-bold text-sm mb-3 uppercase tracking-widest">
                <Sparkles className="h-4 w-4" />
                Colección Premium
              </div>
              <h2 className="font-display text-4xl lg:text-5xl font-bold text-foreground">
                Nuestros Favoritos
              </h2>
            </MotionWrapper>
            <Link
              href="/catalogo"
              className="hidden sm:inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-primary/80 transition-colors group"
            >
              Ver todo el catálogo
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featured.length > 0 ? (
              featured.slice(0, 4).map((product) => (
                <CatalogCard key={product.id} product={product} />
              ))
            ) : (
              <div className="col-span-full text-center py-20 bg-white rounded-3xl border border-dashed border-border">
                <p className="text-muted-foreground italic font-display text-lg">Próximamente nuevas plantas...</p>
              </div>
            )}
          </div>

          <div className="sm:hidden mt-10 text-center">
            <Link
              href="/catalogo"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-primary text-primary font-bold text-sm"
            >
              Ver todos los productos
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* AI Scanner Banner */}
      <section className="py-20 lg:py-28 px-4">
        <div className="container mx-auto max-w-6xl">
          <MotionWrapper
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-[2.5rem] bg-earth px-8 py-16 lg:px-20 lg:py-20 text-white shadow-elevated"
          >
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl" />
            
            <div className="relative flex flex-col lg:flex-row items-center gap-12">
              <div className="flex-1 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold text-white mb-6 border border-white/20">
                  <Sparkles className="h-3.5 w-3.5" />
                  IDENTIFICADOR IA
                </div>
                <h2 className="font-display text-4xl lg:text-5xl font-bold mb-6 leading-tight">
                  ¿Tienes dudas con una planta?
                </h2>
                <p className="text-white/80 max-w-lg leading-relaxed mb-10 font-sans text-lg">
                  Sube una foto o apunta tu cámara para identificar cualquier planta al instante. Obtén nombres, consejos de riego y luz en segundos.
                </p>
                <Link
                  href="/identificador"
                  className="inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-bold text-earth hover:bg-cream transition-all shadow-xl active:scale-95"
                >
                  <ScanLine className="h-5 w-5" />
                  Probar Escáner Gratis
                </Link>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full animate-pulse" />
                <div className="relative flex h-48 w-48 lg:h-56 lg:w-56 items-center justify-center rounded-full bg-white/5 backdrop-blur-md border border-white/20">
                  <ScanLine className="h-20 w-20 lg:h-24 lg:w-24 text-white" />
                </div>
              </div>
            </div>
          </MotionWrapper>
        </div>
      </section>

      {/* Visit CTA */}
      <section className="py-20 lg:py-32 bg-background">
        <div className="container mx-auto px-4">
          <MotionWrapper
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="font-display text-4xl lg:text-6xl font-bold text-foreground mb-8">
              Visítanos en persona
            </h2>
            <p className="text-muted-foreground mb-12 leading-relaxed font-sans text-lg">
              Nada supera la experiencia de ver y sentir nuestras plantas. Te esperamos en el corazón del barrio para asesorarte personalmente.
            </p>
            <Link
              href="/contacto"
              className="inline-flex items-center gap-3 rounded-full bg-primary px-10 py-4 text-sm font-bold text-white hover:opacity-95 transition-all shadow-xl active:scale-95"
            >
              Cómo llegar
              <ArrowRight className="h-5 w-5" />
            </Link>
          </MotionWrapper>
        </div>
      </section>
    </div>
  );
}
