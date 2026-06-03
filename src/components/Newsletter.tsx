import React, { useState } from "react";
import { Sparkles, Send, CheckCircle2 } from "lucide-react";

export default function Newsletter() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    // Validate name lengths and basic email rules
    if (!name.trim()) {
      setErrorMessage("Por favor, introduce tu nombre.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setErrorMessage("Por favor, introduce un correo electrónico válido.");
      return;
    }

    // Success response action state
    setIsSubscribed(true);
    setName("");
    setEmail("");
  };

  return (
    <section className="relative py-24 bg-charcoal text-white overflow-hidden border-t border-[#D4AF37]/15">
      {/* Elegantly styled high-contrast textured background overlay */}
      <div
        className="absolute inset-0 opacity-[0.12] z-0"
        style={{
          backgroundImage: "radial-gradient(#D4AF37 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[30vw] bg-gold/15 rounded-full blur-[160px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Glassmorphic card wrap container */}
        <div className="glass-panel p-8 sm:p-12 md:p-16 rounded-none border border-gold/25 max-w-3xl mx-auto shadow-2xl relative">
          
          {/* Sparkles background icon decoration */}
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-gold text-[#111111] p-3 rounded-none border-4 border-charcoal">
            <Sparkles className="w-5 h-5 text-black" />
          </div>

          {!isSubscribed ? (
            <>
              <h2 className="font-serif text-4xl sm:text-5xl font-bold tracking-tighter mt-2 mb-4 uppercase leading-none">
                Únete al <br /> <span className="text-gold italic font-light">Club de Brillo</span>
              </h2>
              <p className="font-sans text-xs sm:text-sm text-gray-300 font-light max-w-lg mx-auto tracking-wide leading-relaxed mb-8">
                Suscríbete ahora para recibir invitaciones prioritarias a preventas exclusivas, consejos con maquilladores VIP y descuentos de un 15% en tu primer pedido.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4 max-w-md mx-auto">
                <div className="grid grid-cols-1 gap-3">
                  {/* Name field */}
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Tu Nombre de Lujo"
                    className="w-full text-xs font-medium uppercase tracking-[0.2em] bg-white/5 border border-white/20 focus:border-gold py-3.5 px-4 outline-none text-white placeholder-gray-400 dark:placeholder-gray-500 rounded-none transition-colors duration-200"
                    required
                  />

                  {/* Email field */}
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Tu Correo Electrónico"
                    className="w-full text-xs font-medium uppercase tracking-[0.2em] bg-white/5 border border-white/20 focus:border-gold py-3.5 px-4 outline-none text-white placeholder-gray-400 dark:placeholder-gray-500 rounded-none transition-colors duration-200"
                    required
                  />
                </div>

                {errorMessage && (
                  <p className="text-xs text-rose-500 text-left font-semibold">
                    * {errorMessage}
                  </p>
                )}

                {/* Loading action submit */}
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 bg-gold hover:bg-white text-black text-xs uppercase tracking-[0.25em] font-black rounded-none transition-all duration-300 cursor-pointer shadow-lg"
                >
                  <Send className="w-3.5 h-3.5" />
                  Suscripción de Lujo
                </button>
              </form>
            </>
          ) : (
            <div className="animate-scaleIn py-6 flex flex-col items-center">
              <CheckCircle2 className="w-16 h-16 text-gold mb-6" />
              <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tighter mb-3 uppercase leading-none">
                ¡Bienvenida al Círculo Elite!
              </h2>
              <p className="font-sans text-xs text-gold uppercase tracking-[0.25em] font-black mb-4">
                J & M. Glows Cosmetics
              </p>
              <p className="font-sans text-sm text-gray-300 font-light max-w-md mx-auto leading-relaxed">
                Hemos enviado un correo de confirmación con tu código de bienvenida exclusivo del **15% de descuento** para tu primera compra. ¡Fabulosa elección!
              </p>
              <button
                onClick={() => setIsSubscribed(false)}
                className="mt-8 text-xs underline uppercase tracking-widest text-white/50 hover:text-gold transition-colors duration-200 cursor-pointer"
              >
                Suscribir otra cuenta
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
