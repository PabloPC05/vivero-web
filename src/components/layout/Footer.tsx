import Link from 'next/link';
import { Leaf, MapPin, Phone, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-green-800 text-green-100">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Leaf size={20} className="text-green-300" />
              <span className="font-bold text-white text-lg">Dependiente Virtual</span>
            </div>
            <p className="text-sm text-green-300">
              Tu asistente de plantas inteligente. Identifica, aprende y encuentra todo lo que necesitas para tu jardín.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-semibold text-white mb-3">Secciones</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/catalogo" className="hover:text-white transition-colors">Catálogo</Link></li>
              <li><Link href="/identificador" className="hover:text-white transition-colors">Identificador IA</Link></li>
              <li><Link href="/blog" className="hover:text-white transition-colors">Blog</Link></li>
              <li><Link href="/el-vivero" className="hover:text-white transition-colors">El Vivero</Link></li>
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h3 className="font-semibold text-white mb-3">Contacto</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <MapPin size={14} className="text-green-400 flex-shrink-0" />
                <span>Calle del Vivero, 1, Madrid</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={14} className="text-green-400 flex-shrink-0" />
                <span>+34 912 345 678</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-semibold text-white mb-3">Horario</h3>
            <ul className="space-y-1 text-sm">
              <li className="flex items-start gap-2">
                <Clock size={14} className="text-green-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p>Lun - Vie: 9:00 - 19:00</p>
                  <p>Sáb: 9:00 - 14:00</p>
                  <p>Dom: Cerrado</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-green-700 text-center text-sm text-green-400">
          © {new Date().getFullYear()} Dependiente Virtual. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}
