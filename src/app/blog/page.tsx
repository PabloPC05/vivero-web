import type { Metadata } from 'next';
import { BookOpen } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Consejos y guías de jardinería para cuidar tus plantas.',
};

export default function BlogPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 text-center">
      <BookOpen size={48} className="mx-auto text-green-300 mb-4" />
      <h1 className="text-3xl font-bold text-gray-800 mb-3">Blog</h1>
      <p className="text-gray-500 max-w-md mx-auto">
        Próximamente publicaremos guías y consejos de jardinería para ayudarte a cuidar tus plantas.
      </p>
    </div>
  );
}
