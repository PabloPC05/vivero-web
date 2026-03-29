import Link from 'next/link';
import Image from 'next/image';
import { Droplets, Sun, CloudSun, Moon, PawPrint, ArrowRight } from 'lucide-react';
import type { Product } from '@/types';
import { CATEGORY_LABELS } from '@/types';

interface CatalogCardProps {
  product: Product;
}

function LightIcon({ light }: { light: Product['light'] }) {
  if (light === 'Sol Directo') return <Sun size={14} />;
  if (light === 'Luz Indirecta') return <CloudSun size={14} />;
  if (light === 'Sombra') return <Moon size={14} />;
  return null;
}

export default function CatalogCard({ product }: CatalogCardProps) {
  return (
    <Link
      href={`/catalogo/${product.slug}`}
      className="group bg-white rounded-3xl border border-muted hover:border-primary/20 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500 overflow-hidden flex flex-col h-full"
    >
      <div className="relative h-64 overflow-hidden">
        <Image
          src={product.image_url}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-white/90 backdrop-blur-md text-primary px-3 py-1 rounded-full text-xs font-bold shadow-sm border border-primary/10">
            {CATEGORY_LABELS[product.category]}
          </span>
        </div>
        {!product.in_stock && (
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center">
            <span className="bg-white text-foreground px-4 py-1.5 rounded-full text-sm font-bold shadow-lg">
              Agotado
            </span>
          </div>
        )}
      </div>
      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-display text-xl font-bold text-foreground group-hover:text-primary transition-colors mb-2">
          {product.name}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-2 font-sans mb-4 leading-relaxed">
          {product.description}
        </p>

        <div className="mt-auto pt-4 border-t border-muted flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-xs text-muted-foreground font-sans">Precio</span>
            <span className="text-lg font-bold text-primary">{product.price.toFixed(2)} €</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            {product.light && (
              <div title={product.light} className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                <LightIcon light={product.light} />
              </div>
            )}
            <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
              <ArrowRight size={14} />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
