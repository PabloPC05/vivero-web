import type { Metadata } from 'next';
import { Leaf, Heart, Users } from 'lucide-react';

export const metadata: Metadata = {
  title: 'El Vivero',
  description: 'Conoce nuestra historia, nuestro equipo y nuestra pasión por las plantas.',
};

export default function ElViveroPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">El Vivero</h1>

      <div className="space-y-8">
        <div className="bg-white rounded-2xl shadow-sm p-8">
          <div className="flex items-center gap-3 mb-4">
            <Leaf size={24} className="text-green-600" />
            <h2 className="text-xl font-bold text-gray-800">Nuestra Historia</h2>
          </div>
          <p className="text-gray-600 leading-relaxed">
            Desde hace más de 20 años cultivamos y cuidamos las mejores plantas para tu hogar y jard��n. Lo que comenzó como un pequeño vivero familiar se ha convertido en un referente de la jardinería, manteniendo siempre la cercanía y el trato personalizado que nos caracteriza.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-8">
          <div className="flex items-center gap-3 mb-4">
            <Heart size={24} className="text-green-600" />
            <h2 className="text-xl font-bold text-gray-800">Nuestra Pasión</h2>
          </div>
          <p className="text-gray-600 leading-relaxed">
            Creemos que cada planta tiene el poder de transformar un espacio. Por eso seleccionamos cuidadosamente cada especie, nos aseguramos de que llegue en las mejores condiciones y te acompañamos con consejos expertos para que crezca sana y bonita.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-8">
          <div className="flex items-center gap-3 mb-4">
            <Users size={24} className="text-green-600" />
            <h2 className="text-xl font-bold text-gray-800">Nuestro Equipo</h2>
          </div>
          <p className="text-gray-600 leading-relaxed">
            Un equipo de jardineros, botánicos y apasionados del verde que están siempre dispuestos a ayudarte. Ven a conocernos, pregúntanos lo que quieras — estamos aquí para que tu jardín sea un éxito.
          </p>
        </div>
      </div>
    </div>
  );
}
