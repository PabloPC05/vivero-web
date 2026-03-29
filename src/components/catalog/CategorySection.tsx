import Link from 'next/link';
import {
  Flower2,
  TreePine,
  Apple,
  Layers,
  Container,
  Wrench,
} from 'lucide-react';
import type { ProductCategory } from '@/types';
import { CATEGORY_LABELS } from '@/types';

const categoryIcons: Record<ProductCategory, React.ReactNode> = {
  plantas_interior: <Flower2 size={28} />,
  plantas_exterior: <TreePine size={28} />,
  frutales: <Apple size={28} />,
  sustratos: <Layers size={28} />,
  macetas: <Container size={28} />,
  herramientas: <Wrench size={28} />,
};

const categories = Object.entries(CATEGORY_LABELS) as [ProductCategory, string][];

export default function CategorySection() {
  return (
    <section className="py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-800 text-center mb-8">
          Explora nuestro catálogo
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map(([key, label]) => (
            <Link
              key={key}
              href={`/catalogo?categoria=${key}`}
              className="flex flex-col items-center gap-3 p-5 bg-white rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all text-center group"
            >
              <div className="w-14 h-14 rounded-full bg-green-100 text-green-700 flex items-center justify-center group-hover:bg-green-200 transition-colors">
                {categoryIcons[key]}
              </div>
              <span className="text-sm font-medium text-gray-700">{label}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
