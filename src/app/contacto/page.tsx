import type { Metadata } from 'next';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contacto',
  description: 'Encuéntranos, consulta nuestros horarios o ponte en contacto con nosotros.',
};

export default function ContactoPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Contacto</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow-sm p-6 flex items-start gap-4">
          <div className="w-10 h-10 rounded-lg bg-green-100 text-green-700 flex items-center justify-center flex-shrink-0">
            <MapPin size={20} />
          </div>
          <div>
            <h2 className="font-semibold text-gray-800">Dirección</h2>
            <p className="text-sm text-gray-500 mt-1">Calle del Vivero, 1<br />28001 Madrid</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-6 flex items-start gap-4">
          <div className="w-10 h-10 rounded-lg bg-green-100 text-green-700 flex items-center justify-center flex-shrink-0">
            <Phone size={20} />
          </div>
          <div>
            <h2 className="font-semibold text-gray-800">Teléfono</h2>
            <p className="text-sm text-gray-500 mt-1">+34 912 345 678</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-6 flex items-start gap-4">
          <div className="w-10 h-10 rounded-lg bg-green-100 text-green-700 flex items-center justify-center flex-shrink-0">
            <Mail size={20} />
          </div>
          <div>
            <h2 className="font-semibold text-gray-800">Email</h2>
            <p className="text-sm text-gray-500 mt-1">info@vivero.es</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-6 flex items-start gap-4">
          <div className="w-10 h-10 rounded-lg bg-green-100 text-green-700 flex items-center justify-center flex-shrink-0">
            <Clock size={20} />
          </div>
          <div>
            <h2 className="font-semibold text-gray-800">Horario</h2>
            <div className="text-sm text-gray-500 mt-1">
              <p>Lun - Vie: 9:00 - 19:00</p>
              <p>Sáb: 9:00 - 14:00</p>
              <p>Dom: Cerrado</p>
            </div>
          </div>
        </div>
      </div>

      {/* Map placeholder */}
      <div className="mt-8 bg-gray-200 rounded-2xl h-64 flex items-center justify-center text-gray-400">
        <div className="text-center">
          <MapPin size={32} className="mx-auto mb-2" />
          <p>Mapa interactivo (próximamente)</p>
        </div>
      </div>
    </div>
  );
}
