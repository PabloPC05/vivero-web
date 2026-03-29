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
    <section className="py-20 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Explora nuestro catálogo
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto font-sans">
            Encuentra la planta ideal para cada rincón de tu hogar. Dividido por categorías para tu comodidad.
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map(([key, label]) => (
            <Link
              key={key}
              href={`/catalogo?categoria=${key}`}
              className="group flex flex-col items-center gap-4 p-8 bg-white rounded-3xl border border-muted hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 text-center"
            >
              <div className="w-16 h-16 rounded-full bg-primary/5 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-300 transform group-hover:scale-110">
                {categoryIcons[key]}
              </div>
              <span className="text-sm font-bold text-foreground font-sans">{label}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
