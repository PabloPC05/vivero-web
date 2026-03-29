'use client';

import { ShoppingBag } from 'lucide-react';
import ProductCard from './ProductCard';
import type { ProductRecommendation } from '@/types';

interface ProductCarouselProps {
  recommendations: ProductRecommendation[];
}

export default function ProductCarousel({ recommendations }: ProductCarouselProps) {
  return (
    <section>
      <div className="flex items-center gap-2 mb-4">
        <ShoppingBag size={20} className="text-green-700" />
        <h2 className="text-lg font-bold text-gray-800">Productos Recomendados</h2>
      </div>
      <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory -mx-4 px-4 scrollbar-hide">
        {recommendations.map((product, index) => (
          <div key={product.id} style={{ transitionDelay: `${index * 100}ms` }}>
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  );
}
