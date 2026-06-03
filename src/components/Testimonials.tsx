import React, { useState, useEffect } from "react";
import { TESTIMONIALS } from "../data";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    // Automatic carrousel tick every 4.5 seconds
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) =>
        prevIndex === TESTIMONIALS.length - 1 ? 0 : prevIndex + 1
      );
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  const handlePrev = () => {
    setActiveIndex((prevIndex) =>
      prevIndex === 0 ? TESTIMONIALS.length - 1 : prevIndex - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prevIndex) =>
      prevIndex === TESTIMONIALS.length - 1 ? 0 : prevIndex + 1
    );
  };

  return (
    <section className="relative py-24 bg-luxe-cream dark:bg-luxe-gray/40 border-y border-gold/15 overflow-hidden">
      {/* Absolute decorative background layout */}
      <div className="absolute top-0 left-0 w-32 h-32 bg-gold/10 dark:bg-gold/5 blur-3xl pointer-events-none rounded-none" />
      <div className="absolute right-0 bottom-0 w-32 h-32 bg-gold/10 dark:bg-gold/5 blur-3xl pointer-events-none rounded-none" />

      <div className="max-w-4xl mx-auto px-6 text-center">
        {/* Quote aesthetic branding placeholder */}
        <Quote className="w-10 h-10 text-gold/30 mx-auto mb-6" />

        <h2 className="font-serif text-3xl sm:text-5xl font-bold text-charcoal dark:text-white tracking-tighter uppercase leading-none">
          Opiniones Reales
        </h2>
        <p className="text-[11px] uppercase tracking-[0.45em] text-gold font-extrabold mb-12 block mt-3">
          Lo que dicen nuestras distinguidas clientas
        </p>

        {/* Dynamic sliding panel frame */}
        <div className="relative min-h-[220px] max-w-2xl mx-auto flex flex-col justify-center">
          {TESTIMONIALS.map((testimonial, index) => {
            const isCurrent = index === activeIndex;
            return (
              <div
                key={testimonial.id}
                className={`transition-all duration-700 absolute inset-0 flex flex-col justify-center items-center ${
                  isCurrent
                    ? "opacity-100 scale-100 pointer-events-auto"
                    : "opacity-0 scale-95 pointer-events-none"
                }`}
              >
                {/* 5 Golden Stars */}
                <div className="flex items-center space-x-1 mb-5">
                  {Array.from({ length: testimonial.stars }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                  ))}
                </div>

                {/* Body Quote */}
                <p className="font-serif text-base sm:text-xl italic text-charcoal dark:text-white leading-relaxed font-light px-4 sm:px-8">
                  "{testimonial.comment}"
                </p>

                {/* Author Credit */}
                <footer className="mt-6">
                  <cite className="font-sans text-xs uppercase tracking-[0.25em] font-extrabold text-charcoal dark:text-white not-italic">
                    {testimonial.author}
                  </cite>
                  <span className="block text-[10px] text-gray-450 dark:text-gray-400 uppercase tracking-widest mt-1 font-semibold">
                    Clienta premium • {testimonial.date}
                  </span>
                </footer>
              </div>
            );
          })}
        </div>

        {/* Carousel slide controls */}
        <div className="flex items-center justify-center space-x-6 mt-10">
          <button
            onClick={handlePrev}
            className="p-2.5 border border-gold/30 hover:border-gold text-charcoal dark:text-white hover:bg-gold hover:text-black rounded-none transition-all duration-200 cursor-pointer"
            aria-label="Opinión anterior"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {/* Dots Indicator (Sharp rectangular bars) */}
          <div className="flex items-center space-x-2">
            {TESTIMONIALS.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`h-1 cursor-pointer transition-all duration-300 ${
                  index === activeIndex
                    ? "w-8 bg-gold"
                    : "w-2 bg-[#D4AF37]/30 dark:bg-[#D4AF37]/20"
                }`}
                aria-label={`Ir a opinión ${index + 1}`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="p-2.5 border border-gold/30 hover:border-gold text-charcoal dark:text-white hover:bg-gold hover:text-black rounded-none transition-all duration-200 cursor-pointer"
            aria-label="Opinión siguiente"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
