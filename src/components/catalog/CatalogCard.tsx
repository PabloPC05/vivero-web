import Link from 'next/link';
import Image from 'next/image';
import { Droplets, Sun, CloudSun, Moon, PawPrint } from 'lucide-react';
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
      className="group bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-md transition-shadow"
    >
      <div className="relative h-48 overflow-hidden">
        <Image
          src={product.image_url}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {!product.in_stock && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <span className="bg-white text-gray-700 px-3 py-1 rounded-full text-sm font-medium">
              Agotado
            </span>
          </div>
        )}
      </div>
      <div className="p-4">
        <span className="text-xs font-medium text-green-700 bg-green-100 px-2 py-0.5 rounded-full">
          {CATEGORY_LABELS[product.category]}
        </span>
        <h3 className="mt-2 font-semibold text-gray-800 group-hover:text-green-700 transition-colors">
          {product.name}
        </h3>
        <p className="mt-1 text-sm text-gray-500 line-clamp-2">{product.description}</p>

        <div className="mt-3 flex items-center justify-between">
          <span className="text-lg font-bold text-green-700">{product.price.toFixed(2)} €</span>
          <div className="flex items-center gap-2 text-gray-400">
            {product.light && (
              <span title={product.light}>
                <LightIcon light={product.light} />
              </span>
            )}
            {product.care_level && (
              <span title={`Riego: ${product.care_level}`}>
                <Droplets size={14} />
              </span>
            )}
            {product.pet_safe && (
              <span title="Apto para mascotas" className="text-green-500">
                <PawPrint size={14} />
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
