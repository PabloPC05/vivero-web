import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import {
  Sun,
  CloudSun,
  Moon,
  Droplets,
  PawPrint,
  ShieldCheck,
  AlertTriangle,
  ArrowLeft,
  CheckCircle,
  XCircle,
} from 'lucide-react';
import { getProductBySlug, getAllProductSlugs } from '@/lib/supabase/queries';
import { CATEGORY_LABELS } from '@/types';

export async function generateStaticParams() {
  const slugs = await getAllProductSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: 'Producto no encontrado' };
  return {
    title: product.name,
    description: product.description,
  };
}

function LightDisplay({ light }: { light: string | null }) {
  if (!light) return null;
  const Icon = light === 'Sol Directo' ? Sun : light === 'Luz Indirecta' ? CloudSun : Moon;
  return (
    <div className="flex items-center gap-2 p-3 bg-white rounded-xl border border-gray-100">
      <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center">
        <Icon size={20} />
      </div>
      <div>
        <p className="text-xs text-gray-500 uppercase tracking-wider">Luz</p>
        <p className="text-sm font-semibold text-gray-800">{light}</p>
      </div>
    </div>
  );
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const isPlant = ['plantas_interior', 'plantas_exterior', 'frutales'].includes(product.category);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Back link */}
      <Link
        href="/catalogo"
        className="inline-flex items-center gap-2 text-green-700 font-medium hover:text-green-800 mb-6"
      >
        <ArrowLeft size={18} />
        Volver al catálogo
      </Link>

      <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
        {/* Image */}
        <div className="relative h-64 sm:h-80">
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            sizes="(max-width: 896px) 100vw, 896px"
            className="object-cover"
            priority
          />
        </div>

        <div className="p-6 sm:p-8">
          {/* Category badge */}
          <span className="text-xs font-medium text-green-700 bg-green-100 px-3 py-1 rounded-full">
            {CATEGORY_LABELS[product.category]}
          </span>

          {/* Name + price */}
          <h1 className="mt-3 text-2xl sm:text-3xl font-bold text-gray-800">{product.name}</h1>
          <p className="mt-2 text-3xl font-bold text-green-700">{product.price.toFixed(2)} €</p>

          {/* Stock */}
          <div className="mt-3 flex items-center gap-2">
            {product.in_stock ? (
              <>
                <CheckCircle size={16} className="text-green-600" />
                <span className="text-sm text-green-600 font-medium">En stock</span>
              </>
            ) : (
              <>
                <XCircle size={16} className="text-red-500" />
                <span className="text-sm text-red-500 font-medium">Agotado</span>
              </>
            )}
          </div>

          {/* Description */}
          <p className="mt-6 text-gray-600 leading-relaxed">{product.description}</p>

          {/* Care info (only for plants) */}
          {isPlant && (
            <div className="mt-8">
              <h2 className="text-lg font-bold text-gray-800 mb-4">Cuidados</h2>
              <div className="grid grid-cols-2 gap-3">
                <LightDisplay light={product.light} />

                {product.care_level && (
                  <div className="flex items-center gap-2 p-3 bg-white rounded-xl border border-gray-100">
                    <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
                      <Droplets size={20} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wider">Riego</p>
                      <p className="text-sm font-semibold text-gray-800">{product.care_level}</p>
                    </div>
                  </div>
                )}

                <div className={`flex items-center gap-2 p-3 rounded-xl border ${
                  product.pet_safe ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
                }`}>
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    product.pet_safe ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                  }`}>
                    {product.pet_safe ? <ShieldCheck size={20} /> : <AlertTriangle size={20} />}
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider">Mascotas</p>
                    <p className={`text-sm font-semibold ${
                      product.pet_safe ? 'text-green-700' : 'text-red-700'
                    }`}>
                      {product.pet_safe ? 'Segura' : 'Tóxica'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 p-3 bg-white rounded-xl border border-gray-100">
                  <div className="w-10 h-10 rounded-lg bg-green-100 text-green-600 flex items-center justify-center">
                    <PawPrint size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider">Dificultad</p>
                    <p className="text-sm font-semibold text-gray-800">{product.care_level}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
