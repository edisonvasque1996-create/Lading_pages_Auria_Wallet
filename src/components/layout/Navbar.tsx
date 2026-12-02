import { useState } from 'react';
import { AuriaLogo } from '../ui/AuriaLogo';
import { AURIA_LOGIN_URL } from '../../constants';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-emeraldDeep/85 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2.5 group">
          <span className="transition-transform duration-300 group-hover:scale-105">
            <AuriaLogo size="lg" />
          </span>
          <span className="font-display font-extrabold text-xl sm:text-2xl tracking-tight text-white">
            AuriaWallet
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-emerald-100/80">
          <a href="#presentacion" className="hover:text-limeAuria transition">
            Inicio
          </a>
          <a href="#app-interactiva" className="hover:text-limeAuria transition">
            Tu billetera
          </a>
          <a href="#simulador" className="hover:text-limeAuria transition">
            Cotizaciones
          </a>
          <a href="#beneficios" className="hover:text-limeAuria transition">
            Beneficios
          </a>
          <a href="#seguridad" className="hover:text-limeAuria transition">
            Seguridad
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={AURIA_LOGIN_URL}
            className="px-4 sm:px-5 py-2.5 rounded-full bg-limeAuria hover:bg-limeHover text-emeraldDeep font-bold text-xs sm:text-sm transition shadow-lime-glow active:scale-95"
          >
            Crear cuenta gratis
          </a>
          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            className="md:hidden p-2 rounded-xl bg-white/10 text-white hover:bg-white/15"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="md:hidden bg-emeraldCard border-b border-white/10 px-6 py-4 space-y-3 text-sm font-medium"
        >
          <a
            href="#presentacion"
            onClick={() => setMobileOpen(false)}
            className="block py-2 text-limeAuria font-semibold"
          >
            Inicio y cotizaciones
          </a>
          <a
            href="#app-interactiva"
            onClick={() => setMobileOpen(false)}
            className="block py-2 text-emerald-100 hover:text-limeAuria"
          >
            Tu billetera
          </a>
          <a
            href="#simulador"
            onClick={() => setMobileOpen(false)}
            className="block py-2 text-emerald-100 hover:text-limeAuria"
          >
            Convertir monedas
          </a>
          <a
            href="#beneficios"
            onClick={() => setMobileOpen(false)}
            className="block py-2 text-emerald-100 hover:text-limeAuria"
          >
            Beneficios
          </a>
          <a
            href="#seguridad"
            onClick={() => setMobileOpen(false)}
            className="block py-2 text-emerald-100 hover:text-limeAuria"
          >
            Seguridad
          </a>
        </div>
      )}
    </header>
  );
}