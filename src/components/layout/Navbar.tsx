'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Leaf, Menu, X, ScanLine } from 'lucide-react';

const links = [
  { href: '/', label: 'Inicio' },
  { href: '/catalogo', label: 'Catálogo' },
  { href: '/el-vivero', label: 'El Vivero' },
  { href: '/contacto', label: 'Contacto' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const isHomePage = pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      setScrolled(currentScrollY > 20);

      if (currentScrollY <= 50) {
        setVisible(true);
      } else if (currentScrollY > lastScrollY) {
        setVisible(false);
      } else {
        setVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const isSolid = scrolled || !isHomePage;

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-in-out transform ${
        visible ? 'translate-y-0' : '-translate-y-full'
      } ${
        isSolid 
          ? 'bg-background/90 backdrop-blur-lg border-b border-border py-3 shadow-soft' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <motion.div 
            whileHover={{ rotate: 15, scale: 1.1 }}
            className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20 transition-transform"
          >
            <Leaf size={20} className="text-white" />
          </motion.div>
          <span className={`font-display font-bold text-xl transition-colors duration-500 ${isSolid ? 'text-foreground' : 'text-white'}`}>
            Dependiente Virtual
          </span>
        </Link>

        {/* Desktop links */}
        <div className={`hidden md:flex items-center gap-1 rounded-full p-1 border transition-all duration-500 ${
          isSolid ? 'bg-muted/50 border-border' : 'bg-white/5 backdrop-blur-md border-white/10'
        }`}>
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-5 py-2 rounded-full text-sm font-bold transition-colors duration-300 ${
                  isActive
                    ? 'text-white'
                    : isSolid 
                      ? 'text-foreground hover:text-primary'
                      : 'text-white/80 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    transition={{ type: "spring", bounce: 0.25, duration: 0.6 }}
                    className="absolute inset-0 bg-primary rounded-full shadow-md z-[-1]"
                  />
                )}
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* Desktop CTA */}
        <Link
          href="/identificador"
          className={`hidden md:flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-500 active:scale-95 shadow-lg ${
            isSolid 
              ? 'bg-primary text-white hover:bg-primary/90 shadow-primary/20' 
              : 'bg-white text-primary hover:bg-cream shadow-white/10'
          }`}
        >
          <ScanLine size={18} />
          Escanear
        </Link>

        {/* Mobile menu button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`md:hidden p-2 rounded-xl transition-colors duration-500 ${
            isSolid ? 'text-foreground hover:bg-muted' : 'text-white hover:bg-white/10'
          }`}
          aria-label="Menú"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
            className="md:hidden overflow-hidden bg-background border-b border-border shadow-elevated"
          >
            <div className="px-4 py-6 flex flex-col gap-2">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`px-5 py-4 rounded-2xl text-base font-bold transition-all ${
                    pathname === link.href
                      ? 'bg-primary/10 text-primary'
                      : 'text-muted-foreground hover:bg-muted'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/identificador"
                onClick={() => setIsOpen(false)}
                className="mt-4 flex items-center justify-center gap-3 px-5 py-5 bg-primary text-white font-bold rounded-2xl text-base shadow-xl shadow-primary/20"
              >
                <ScanLine size={20} />
                Escanear Planta
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
