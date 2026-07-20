"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#concept", label: "Concepto" },
  { href: "#story", label: "Nuestra Historia" },
  { href: "#reserve", label: "Acceso Fundador" },
  { href: "#location", label: "Ubicación" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open ? "glass-nav" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:h-20 sm:px-8 lg:px-10">
        <a href="#top" className="group flex flex-col leading-none" aria-label="Inicio Vértice Golf Lounge">
          <span className="font-serif text-[1.15rem] font-semibold tracking-[0.35em] text-cream sm:text-xl">
            VÉRTICE
          </span>
          <span className="mt-0.5 text-[0.55rem] font-light tracking-[0.42em] text-champagne/80 sm:text-[0.6rem]">
            GOLF LOUNGE
          </span>
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-[0.7rem] font-medium uppercase tracking-[0.22em] text-cream/70 transition-colors hover:text-champagne"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="#reserve"
            className="btn-champagne hidden rounded-sm px-5 py-2.5 text-[0.65rem] font-semibold uppercase tracking-[0.18em] sm:inline-block"
          >
            Reservar Bahía
          </a>
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-sm border border-cream/15 p-2 text-cream lg:hidden"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="glass-nav border-t border-champagne/10 lg:hidden"
          >
            <ul className="flex flex-col gap-1 px-5 py-6">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block py-3 font-serif text-2xl text-cream/90 transition-colors hover:text-champagne"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-4">
                <a
                  href="#reserve"
                  onClick={() => setOpen(false)}
                  className="btn-champagne inline-block w-full rounded-sm px-5 py-3.5 text-center text-[0.7rem] font-semibold uppercase tracking-[0.18em]"
                >
                  Reservar Bahía
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
