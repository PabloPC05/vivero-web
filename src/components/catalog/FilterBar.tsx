'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { Filter } from 'lucide-react';
import { CATEGORY_LABELS } from '@/types';
import type { ProductCategory } from '@/types';

const categories = Object.entries(CATEGORY_LABELS) as [ProductCategory, string][];

const lightOptions = [
  { value: 'Sombra', label: 'Sombra' },
  { value: 'Luz Indirecta', label: 'Luz Indirecta' },
  { value: 'Sol Directo', label: 'Sol Directo' },
];

export default function FilterBar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get('categoria') || '';
  const activeLight = searchParams.get('luz') || '';
  const activePetSafe = searchParams.get('mascotas') === 'true';

  function updateFilter(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    router.push(`/catalogo?${params.toString()}`);
  }

  function togglePetSafe() {
    const params = new URLSearchParams(searchParams.toString());
    if (activePetSafe) {
      params.delete('mascotas');
    } else {
      params.set('mascotas', 'true');
    }
    router.push(`/catalogo?${params.toString()}`);
  }

  function clearFilters() {
    router.push('/catalogo');
  }

  const hasFilters = activeCategory || activeLight || activePetSafe;

  return (
    <div className="bg-white rounded-2xl shadow-sm p-4 mb-6">
      <div className="flex items-center gap-2 mb-3">
        <Filter size={18} className="text-green-700" />
        <h2 className="font-semibold text-gray-800">Filtros</h2>
        {hasFilters && (
          <button
            onClick={clearFilters}
            className="ml-auto text-xs text-green-600 hover:text-green-800 font-medium"
          >
            Limpiar filtros
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {/* Category pills */}
        {categories.map(([key, label]) => (
          <button
            key={key}
            onClick={() => updateFilter('categoria', activeCategory === key ? '' : key)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
              activeCategory === key
                ? 'bg-green-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {label}
          </button>
        ))}

        <div className="w-px h-6 bg-gray-200 self-center mx-1" />

        {/* Light pills */}
        {lightOptions.map((opt) => (
          <button
            key={opt.value}
            onClick={() => updateFilter('luz', activeLight === opt.value ? '' : opt.value)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
              activeLight === opt.value
                ? 'bg-amber-500 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {opt.label}
          </button>
        ))}

        <div className="w-px h-6 bg-gray-200 self-center mx-1" />

        {/* Pet safe toggle */}
        <button
          onClick={togglePetSafe}
          className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
            activePetSafe
              ? 'bg-green-600 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          Apto mascotas
        </button>
      </div>
    </div>
  );
}
