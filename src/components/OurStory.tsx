"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function OurStory() {
  return (
    <section id="story" className="relative overflow-hidden bg-charcoal py-24 sm:py-32">
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-1/2 opacity-30"
        style={{
          background:
            "radial-gradient(ellipse at right center, rgba(0,77,64,0.35), transparent 70%)",
        }}
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10">
        <motion.div
          initial={{ opacity: 0, x: -28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-[0.65rem] font-medium uppercase tracking-[0.35em] text-champagne">
            Nuestra Historia
          </p>
          <h2 className="mt-4 font-serif text-4xl font-medium tracking-tight text-cream sm:text-5xl">
            Nacidos de las lluvias
            <span className="block text-cream/50">y las rondas incompletas</span>
          </h2>

          <div className="mt-8 space-y-5 text-sm font-light leading-relaxed text-cream/65 sm:text-base">
            <p>
              Fundado a finales de 2025 por un grupo de golfistas nicaragüenses
              apasionados y emprendedores tecnológicos que se cansaron de tener que viajar kilómetros y de esperar
              el fin de las temporadas lluviosas tropicales para mejorar sus
              handicaps.
            </p>
            <p>
              Vértice nació para fusionar el entrenamiento atlético de élite a
              nivel PGA con un ambiente de lounge social altamente exclusivo—
              llevando infraestructura de golf de clase mundial al corazón de
              Centroamérica.
            </p>
            <p>
              Lo que comenzó como una frustración compartida se convirtió en una
              ambición singular: un santuario privado donde el juego nunca se
              detiene, y la noche nunca se conforma con lo ordinario.
            </p>
          </div>

          <div className="mt-10 flex items-center gap-6 border-t border-champagne/15 pt-8">
            <div>
              <p className="font-serif text-3xl text-champagne">2025</p>
              <p className="mt-1 text-[0.65rem] uppercase tracking-[0.2em] text-cream/45">
                Fundación
              </p>
            </div>
            <div className="h-10 w-px bg-champagne/20" />
            <div>
              <p className="font-serif text-3xl text-champagne">Feb</p>
              <p className="mt-1 text-[0.65rem] uppercase tracking-[0.2em] text-cream/45">
                Apertura 2027
              </p>
            </div>
            <div className="h-10 w-px bg-champagne/20" />
            <div>
              <p className="font-serif text-3xl text-champagne">1.º</p>
              <p className="mt-1 text-[0.65rem] uppercase tracking-[0.2em] text-cream/45">
                En Nicaragua
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative aspect-[4/5] w-full overflow-hidden sm:aspect-[5/6]"
        >
          <Image
            src="/images/lounge-bar.jpg"
            alt="Bar The Master's Lounge en Vértice Golf Lounge"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute inset-0 ring-1 ring-inset ring-champagne/15" />
        </motion.div>
      </div>
    </section>
  );
}
