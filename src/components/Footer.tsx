import { Mail, Share2 } from "lucide-react";

const links = [
  { href: "#", label: "Política de Privacidad" },
  { href: "#", label: "Eventos Corporativos" },
  { href: "#reserve", label: "Membresías" },
  { href: "#", label: "Preguntas Frecuentes" },
];

export default function Footer() {
  return (
    <footer className="border-t border-champagne/15 bg-charcoal">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-end">
          <div>
            <a href="#top" className="inline-block">
              <span className="font-serif text-2xl font-semibold tracking-[0.32em] text-cream">
                VÉRTICE
              </span>
              <span className="mt-1 block text-[0.55rem] font-light tracking-[0.4em] text-champagne/75">
                GOLF LOUNGE
              </span>
            </a>
            <p className="mt-5 max-w-xs text-sm font-light text-cream/45">
              El primer simulador de golf indoor premium y club social de
              Nicaragua.
            </p>
          </div>

          <nav aria-label="Pie de página">
            <ul className="flex flex-wrap gap-x-8 gap-y-3">
              {links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[0.65rem] uppercase tracking-[0.2em] text-cream/50 transition-colors hover:text-champagne"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-4">
            <a
              href="mailto:hello@verticegolflounge.com"
              className="flex h-10 w-10 items-center justify-center border border-cream/15 text-cream/60 transition-colors hover:border-champagne/40 hover:text-champagne"
              aria-label="Correo"
            >
              <Mail size={16} strokeWidth={1.5} />
            </a>
            <a
              href="#"
              className="flex h-10 w-10 items-center justify-center border border-cream/15 text-cream/60 transition-colors hover:border-champagne/40 hover:text-champagne"
              aria-label="Redes sociales"
            >
              <Share2 size={16} strokeWidth={1.5} />
            </a>
          </div>
        </div>

        <div className="section-rule mt-12" />

        <p className="mt-8 text-center text-[0.65rem] tracking-[0.12em] text-cream/35 sm:text-left">
          © 2026 Vértice Golf Lounge. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
