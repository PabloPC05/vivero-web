import { Suspense } from 'react';
import type { Metadata } from 'next';
import FilterBar from '@/components/catalog/FilterBar';
import ProductGrid from '@/components/catalog/ProductGrid';
import { getProducts } from '@/lib/supabase/queries';

export const metadata: Metadata = {
  title: 'Catálogo',
  description: 'Explora nuestro catálogo de plantas, macetas, sustratos y herramientas de jardinería.',
};

export default async function CatalogoPage({
  searchParams,
}: {
  searchParams: Promise<{ categoria?: string; luz?: string; mascotas?: string }>;
}) {
  const params = await searchParams;
  const products = await getProducts(params);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Catálogo</h1>
      <Suspense fallback={<div className="h-20 bg-gray-100 rounded-2xl animate-pulse" />}>
        <FilterBar />
      </Suspense>
      <ProductGrid products={products} />
    </div>
  );
}
