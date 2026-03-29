import Link from 'next/link';
import { Leaf, MapPin, Phone, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-card pt-20 pb-10 border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
                <Leaf size={20} className="text-white" />
              </div>
              <span className="font-display font-bold text-2xl text-foreground tracking-tight">
                Dependiente Virtual
              </span>
            </div>
            <p className="text-muted-foreground leading-relaxed font-sans text-base">
              Tu compañero experto en el mundo botánico. Combinamos tradición y tecnología para que tus plantas luzcan siempre radiantes.
            </p>
          </div>

          {/* Quick links */}
          <div className="space-y-6">
            <h3 className="font-display font-bold text-xl text-foreground">Explora</h3>
            <ul className="space-y-4 text-base font-sans">
              <li><Link href="/" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group"><div className="w-1.5 h-1.5 rounded-full bg-primary/20 group-hover:bg-primary transition-colors" /> Inicio</Link></li>
              <li><Link href="/catalogo" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group"><div className="w-1.5 h-1.5 rounded-full bg-primary/20 group-hover:bg-primary transition-colors" /> Catálogo</Link></li>
              <li><Link href="/identificador" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group"><div className="w-1.5 h-1.5 rounded-full bg-primary/20 group-hover:bg-primary transition-colors" /> Identificador IA</Link></li>
              <li><Link href="/el-vivero" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group"><div className="w-1.5 h-1.5 rounded-full bg-primary/20 group-hover:bg-primary transition-colors" /> El Vivero</Link></li>
            </ul>
          </div>

          {/* Contact info */}
          <div className="space-y-6">
            <h3 className="font-display font-bold text-xl text-foreground">Contacto</h3>
            <ul className="space-y-4 text-base font-sans">
              <li className="flex items-start gap-3 group">
                <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center text-primary group-hover:scale-110 transition-transform shrink-0">
                  <MapPin size={20} />
                </div>
                <span className="text-muted-foreground pt-1">Calle del Vivero, 1,<br />28001 Madrid</span>
              </li>
              <li className="flex items-center gap-3 group">
                <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center text-primary group-hover:scale-110 transition-transform shrink-0">
                  <Phone size={20} />
                </div>
                <span className="text-muted-foreground">+34 912 345 678</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div className="space-y-6">
            <h3 className="font-display font-bold text-xl text-foreground">Horario</h3>
            <div className="flex items-start gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center text-primary group-hover:scale-110 transition-transform shrink-0">
                <Clock size={20} />
              </div>
              <ul className="space-y-2 text-base font-sans text-muted-foreground pt-1">
                <li className="flex justify-between gap-4"><span>Lun - Vie:</span> <span className="font-bold text-foreground">9:00 - 19:00</span></li>
                <li className="flex justify-between gap-4"><span>Sábados:</span> <span className="font-bold text-foreground">10:00 - 14:00</span></li>
                <li className="flex justify-between gap-4"><span>Domingos:</span> <span className="text-secondary font-bold">Cerrado</span></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-6 text-sm text-muted-foreground font-sans">
          <p>© {new Date().getFullYear()} Dependiente Virtual. Hecho con amor por la naturaleza.</p>
          <div className="flex gap-8">
            <Link href="#" className="hover:text-primary transition-colors">Privacidad</Link>
            <Link href="#" className="hover:text-primary transition-colors">Términos</Link>
            <Link href="#" className="hover:text-primary transition-colors">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
