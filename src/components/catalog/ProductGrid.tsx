import type { Product } from '@/types';
import CatalogCard from './CatalogCard';

interface ProductGridProps {
  products: Product[];
}

export default function ProductGrid({ products }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-gray-500 text-lg">No se encontraron productos con estos filtros.</p>
        <p className="text-gray-400 text-sm mt-1">Prueba a cambiar o limpiar los filtros.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => (
        <CatalogCard key={product.id} product={product} />
      ))}
    </div>
  );
}
