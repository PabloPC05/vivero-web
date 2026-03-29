'use client';

import { motion } from 'framer-motion';
import type { ProductRecommendation } from '@/types';

interface ProductCardProps {
  product: ProductRecommendation;
}

const typeBadge: Record<ProductRecommendation['type'], { label: string; className: string }> = {
  complemento: { label: 'Complemento', className: 'bg-blue-100 text-blue-700' },
  sustrato: { label: 'Sustrato', className: 'bg-amber-100 text-amber-700' },
  maceta: { label: 'Maceta', className: 'bg-stone-100 text-stone-700' },
  flor_relleno: { label: 'Planta', className: 'bg-pink-100 text-pink-700' },
};

export default function ProductCard({ product }: ProductCardProps) {
  const badge = typeBadge[product.type];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="min-w-[240px] max-w-[280px] bg-white rounded-2xl shadow-md overflow-hidden snap-center flex-shrink-0"
    >
      <div className="h-36 overflow-hidden">
        <img
          src={product.image_url}
          alt={product.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${badge.className}`}>
            {badge.label}
          </span>
          <span className="text-lg font-bold text-green-700">
            {product.price.toFixed(2)} €
          </span>
        </div>
        <h3 className="text-sm font-semibold text-gray-800 mb-1">{product.name}</h3>
        <p className="text-xs text-gray-500">{product.reason}</p>
      </div>
    </motion.div>
  );
}
