"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    const play = video.play();
    if (play && typeof play.catch === "function") {
      play.catch(() => {
        /* Autoplay may be blocked until interaction; muted + playsInline covers most cases */
      });
    }
  }, []);

  return (
    <section id="top" className="relative flex min-h-[100svh] items-end overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <video
          ref={videoRef}
          className="h-[133.333%] w-full object-cover object-top"
          muted
          autoPlay
          loop
          playsInline
          preload="auto"
          poster="/images/hero-bg.jpg"
          aria-label="Presentación del simulador Vértice Golf Lounge"
        >
          <source src="/videos/showcase.mp4" type="video/mp4" />
        </video>
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(11,12,16,0.55) 0%, rgba(11,12,16,0.35) 35%, rgba(11,12,16,0.75) 70%, rgba(11,12,16,0.97) 100%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-40"
          style={{
            background:
              "radial-gradient(ellipse 70% 50% at 70% 40%, transparent 20%, rgba(11,12,16,0.55) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-24 pt-32 sm:px-8 sm:pb-28 lg:px-10 lg:pb-32">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <p className="mb-5 font-serif text-[50px] font-semibold tracking-[0.28em] text-cream lg:text-[3.35rem]">
            VÉRTICE
          </p>

          <h1 className="font-serif text-[2.15rem] font-medium leading-[1.12] tracking-tight text-cream sm:text-5xl md:text-6xl lg:text-[4.15rem]">
            El futuro del golf.
            <span className="mt-1 block text-champagne">Llega a Managua.</span>
          </h1>

          <p className="mt-6 max-w-xl text-sm font-light leading-relaxed text-cream/75 sm:text-base md:text-lg">
            Vive los campos más exclusivos del mundo con analítica 4K de precisión
            impecable. Lujo sin igual, llueva o truene.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <a
              href="#reserve"
              className="btn-champagne inline-flex items-center justify-center rounded-sm px-7 py-3.5 text-center text-[0.7rem] font-semibold uppercase tracking-[0.16em]"
            >
              Asegura Acceso Fundador — $25
            </a>
            <a
              href="#concept"
              className="btn-outline-cream inline-flex items-center justify-center rounded-sm px-7 py-3.5 text-center text-[0.7rem] font-medium uppercase tracking-[0.16em]"
            >
              Explorar Tecnología
            </a>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#concept"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-cream/40 transition-colors hover:text-champagne"
        aria-label="Ir al concepto"
      >
        <ChevronDown className="animate-bounce" size={22} />
      </motion.a>
    </section>
  );
}
