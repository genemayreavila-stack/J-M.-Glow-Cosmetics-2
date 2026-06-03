import React, { useEffect, useState } from "react";
import { motion } from "motion/react";

interface HeroProps {
  onCtaClick: () => void;
}

export default function Hero({ onCtaClick }: HeroProps) {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-charcoal"
    >
      {/* Background with luxury parallax effect and golden gradients */}
      <div
        className="absolute inset-0 z-0 transition-transform duration-100 ease-out"
        style={{
          transform: `translateY(${scrollY * 0.35}px) scale(1.08)`,
          backgroundImage: `linear-gradient(to right, rgba(17,17,17,0.7) 30%, rgba(17,17,17,0.45) 60%, rgba(17,17,17,0.7) 100%), linear-gradient(to bottom, rgba(17,17,17,0.4), rgba(17,17,17,0.9)), url('https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=1920')`,
          backgroundSize: "cover",
          backgroundPosition: "center 40%",
        }}
      />

      {/* Golden luminous background light leak */}
      <div className="absolute top-1/4 right-1/4 w-[40vw] h-[40vw] rounded-full bg-[#D4AF37] opacity-[0.08] blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[35vw] h-[35vw] rounded-full bg-[#F8E8E8] opacity-[0.06] blur-[150px] pointer-events-none" />

      {/* Main content */}
      <div className="absolute -left-24 top-1/2 -translate-y-1/2 opacity-[0.04] pointer-events-none select-none hidden xl:block text-white">
        <h2 className="text-[240px] font-serif font-bold leading-none rotate-90 tracking-tighter uppercase">GLOW</h2>
      </div>

      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 text-center text-white mt-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, ease: "easeOut" }}
          className="space-y-6 sm:space-y-8"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="inline-block"
          >
            <span className="text-[10px] md:text-xs uppercase tracking-[0.45em] border border-gold/30 text-gold font-bold px-5 py-2.5 bg-charcoal/70 backdrop-blur-md">
              Colección Glamour 2026
            </span>
          </motion.div>

          {/* Principal Title */}
          <h1 className="font-serif text-5xl sm:text-6xl md:text-8xl font-bold tracking-tighter leading-[0.95] max-w-4xl mx-auto drop-shadow-2xl">
            Descubre tu <br className="hidden sm:inline" />
            <span className="italic font-light text-transparent bg-clip-text bg-gradient-to-r from-gold via-gold-light to-gold-dark">brillo</span> perfecto
          </h1>

          {/* Subtitle */}
          <p className="font-sans text-xs sm:text-sm md:text-base max-w-md mx-auto text-gray-300 font-light tracking-wide leading-relaxed">
            Maquillaje de alta gama diseñado meticulosamente para realzar la sofisticación de tu belleza natural con acabados de diamante.
          </p>

          {/* Custom double premium action buttons from design specification */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-col sm:flex-row justify-center gap-4 pt-4 max-w-md mx-auto"
          >
            <button
              onClick={onCtaClick}
              className="bg-gold text-black px-10 py-4 font-bold uppercase text-[11px] tracking-[0.2em] hover:bg-white hover:text-black transition-all duration-300 cursor-pointer shadow-md"
            >
              Comprar Ahora
            </button>
            <button
              onClick={() => {
                const spec = document.getElementById("nosotros");
                if (spec) {
                  const headerOffset = 85;
                  const ePos = spec.getBoundingClientRect().top;
                  const offsetPos = ePos + window.pageYOffset - headerOffset;
                  window.scrollTo({ top: offsetPos, behavior: "smooth" });
                }
              }}
              className="border border-gold text-gold px-10 py-4 font-bold uppercase text-[11px] tracking-[0.2em] hover:bg-gold hover:text-black transition-all duration-300 cursor-pointer"
            >
              Explorar
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative Golden Line Divider at base */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center">
        <span className="text-[9px] uppercase tracking-[0.3em] opacity-40 text-white font-medium mb-3">
          Ver Productos
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          className="w-[1px] h-10 bg-gradient-to-b from-[#D4AF37] to-transparent"
        />
      </div>
    </section>
  );
}
