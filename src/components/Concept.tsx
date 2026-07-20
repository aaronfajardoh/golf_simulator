"use client";

import { motion } from "framer-motion";
import { MonitorPlay, Wine, Snowflake } from "lucide-react";
import Image from "next/image";

const features = [
  {
    icon: MonitorPlay,
    title: "Simuladores Ultra-HD 4K",
    description:
      "Impulsados por tecnología TrackMan y Foresight con 99.4% de precisión en el seguimiento de la bola—cada spin, lanzamiento y carry medido con exactitud de nivel PGA.",
  },
  {
    icon: Wine,
    title: "The Master's Lounge",
    description:
      "Un bar de cócteles premium, destilados selectos y menús de catering a medida para eventos corporativos y partidas privadas después del hoyo dieciocho.",
  },
  {
    icon: Snowflake,
    title: "Clima Controlado a la Perfección",
    description:
      "Escapa del calor de Managua o de la temporada de lluvias en suites privadas con aire acondicionado impecable y acústica optimizada para concentración y conversación.",
  },
];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.14 },
  },
};

const item = {
  hidden: { opacity: 0, y: 32 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function Concept() {
  return (
    <section id="concept" className="relative bg-atmosphere py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-[0.65rem] font-medium uppercase tracking-[0.35em] text-champagne">
            El Concepto
          </p>
          <h2 className="mt-4 font-serif text-4xl font-medium tracking-tight text-cream sm:text-5xl md:text-[3.25rem]">
            Donde la precisión encuentra el privilegio
          </h2>
          <p className="mt-5 text-sm font-light leading-relaxed text-cream/65 sm:text-base">
            Vértice es el primer simulador de golf indoor premium y club social
            de Nicaragua—diseñado para atletas que no aceptan compromisos, y
            anfitriones que exigen atmósfera.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8 }}
            className="relative aspect-[4/5] overflow-hidden sm:aspect-[16/11] lg:col-span-5 lg:aspect-[4/5]"
          >
            <Image
              src="/images/hitting-bay.jpg"
              alt="Bahía privada de simulador de golf 4K con analítica TrackMan"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-bright/50 to-transparent" />
          </motion.div>

          <motion.ul
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="flex flex-col gap-10 lg:col-span-7"
          >
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <motion.li key={feature.title} variants={item} className="flex gap-5">
                  <div className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center border border-champagne/25 bg-matte/60 text-champagne">
                    <Icon size={20} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl font-medium text-cream sm:text-[1.65rem]">
                      {feature.title}
                    </h3>
                    <p className="mt-2 max-w-lg text-sm font-light leading-relaxed text-cream/60 sm:text-[0.95rem]">
                      {feature.description}
                    </p>
                  </div>
                </motion.li>
              );
            })}
          </motion.ul>
        </div>

        <div className="section-rule mt-20" />
      </div>
    </section>
  );
}
