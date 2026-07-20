"use client";

import { motion } from "framer-motion";
import { Clock, MapPin, Navigation } from "lucide-react";

const landmarks = [
  { name: "Galerías Santo Domingo", distance: "4 min", x: "62%", y: "38%" },
  { name: "Valle de Santo Domingo", distance: "En el sitio", x: "48%", y: "52%" },
  { name: "Carretera a Masaya", distance: "Km 12", x: "35%", y: "58%" },
];

export default function Location() {
  return (
    <section id="location" className="relative bg-charcoal py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-[0.65rem] font-medium uppercase tracking-[0.35em] text-champagne">
              Ubicación
            </p>
            <h2 className="mt-4 font-serif text-4xl font-medium tracking-tight text-cream sm:text-5xl">
              En el corredor de alto nivel de Managua
            </h2>
            <p className="mt-5 max-w-md text-sm font-light leading-relaxed text-cream/65 sm:text-base">
              Posicionado intencionalmente en la zona de Santo Domingo, Managua—para una llegada sin esfuerzo después del
              trabajo o antes de una cena tardía.
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex gap-4">
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center border border-champagne/25 text-champagne">
                  <MapPin size={18} strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-[0.65rem] uppercase tracking-[0.22em] text-cream/45">
                    Dirección
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-cream/85 sm:text-base">
                  3QR4+7MX, Managua, Nicaragua
                    <br />
                    Santo Domingo, Managua, Nicaragua
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center border border-champagne/25 text-champagne">
                  <Clock size={18} strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-[0.65rem] uppercase tracking-[0.22em] text-cream/45">
                    Horario
                  </p>
                  <p className="mt-1.5 text-sm text-cream/85 sm:text-base">
                    Lunes – Domingo: 7:00 AM – Medianoche
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center border border-champagne/25 text-champagne">
                  <Navigation size={18} strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-[0.65rem] uppercase tracking-[0.22em] text-cream/45">
                    Cercanías
                  </p>
                  <p className="mt-1.5 text-sm text-cream/85 sm:text-base">
                    Cerca de Galerías Santo Domingo · Corredor del Valle
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8 }}
            className="relative aspect-[4/3] overflow-hidden border border-champagne/15 bg-matte sm:aspect-square lg:aspect-[5/4]"
          >
            <div className="map-grid absolute inset-0 opacity-60" />

            <svg
              className="absolute inset-0 h-full w-full"
              viewBox="0 0 400 320"
              fill="none"
              aria-hidden
            >
              <path
                d="M0 210 Q120 190 200 200 T400 170"
                stroke="rgba(212,175,55,0.35)"
                strokeWidth="3"
              />
              <path
                d="M80 0 L140 320"
                stroke="rgba(5,150,105,0.25)"
                strokeWidth="2"
              />
              <path
                d="M260 0 Q280 160 300 320"
                stroke="rgba(156,163,175,0.2)"
                strokeWidth="1.5"
              />
              <circle cx="195" cy="175" r="28" stroke="rgba(212,175,55,0.25)" strokeWidth="1" />
              <circle cx="195" cy="175" r="48" stroke="rgba(212,175,55,0.12)" strokeWidth="1" />
            </svg>

            <div className="absolute left-1/2 top-[52%] z-10 -translate-x-1/2 -translate-y-1/2">
              <motion.div
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ repeat: Infinity, duration: 2.4, ease: "easeInOut" }}
                className="relative flex flex-col items-center"
              >
                <div className="rounded-sm bg-champagne px-3 py-1.5 font-serif text-sm font-semibold tracking-wide text-charcoal shadow-lg">
                  Vértice
                </div>
                <div className="mt-1 h-3 w-3 rotate-45 bg-champagne" />
              </motion.div>
            </div>

            {landmarks.map((lm) => (
              <div
                key={lm.name}
                className="absolute z-[5] -translate-x-1/2 -translate-y-1/2"
                style={{ left: lm.x, top: lm.y }}
              >
                <div className="whitespace-nowrap rounded-sm border border-cream/10 bg-charcoal/80 px-2.5 py-1.5 backdrop-blur-sm">
                  <p className="text-[0.6rem] font-medium text-cream/90">{lm.name}</p>
                  <p className="text-[0.55rem] text-champagne/70">{lm.distance}</p>
                </div>
              </div>
            ))}

            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-transparent p-4 pt-16">
              <p className="text-center text-[0.6rem] uppercase tracking-[0.25em] text-cream/40">
                Valle de Santo Domingo · Managua
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
