import React from "react";
import { Product } from "../types";
import { X, Star, Sparkles, AlertCircle, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

export default function ProductDetailModal({
  product,
  onClose,
  onAddToCart,
}: ProductDetailModalProps) {
  if (!product) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
        {/* Backdrop visual dimmer layer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#111111]/80 backdrop-blur-sm cursor-pointer"
        />

        {/* Modal glass panel container overlay */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ type: "spring", damping: 25, stiffness: 350 }}
          className="relative w-full max-w-4xl bg-white dark:bg-charcoal border border-[#D4AF37]/35 shadow-[0_20px_50px_rgba(212,175,55,0.15)] rounded-sm overflow-hidden z-10"
        >
          {/* Close button top right */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2 bg-charcoal/80 text-white hover:text-gold hover:bg-black rounded-full transition-all duration-200 cursor-pointer"
            aria-label="Cerrar modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Left Image half with best-seller indication */}
            <div className="relative aspect-square md:h-full min-h-[300px] bg-[#FCF8F8] dark:bg-[#1A1A1A]">
              <img
                src={product.img}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.isBestSeller && (
                <div className="absolute top-4 left-4 bg-gold text-[#111111] text-[10px] font-bold tracking-widest px-4 py-1.5 uppercase shadow-md">
                  Best Seller de la Casa
                </div>
              )}
            </div>

            {/* Right Information Details pane */}
            <div className="p-6 md:p-10 flex flex-col justify-between max-h-[85vh] overflow-y-auto">
              <div>
                {/* Category label */}
                <span className="text-xs text-gold uppercase tracking-[0.25em] font-semibold block mb-2">
                  {product.category}
                </span>

                {/* Primary Name heading */}
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-charcoal dark:text-white leading-tight mb-2">
                  {product.name}
                </h2>

                {/* Price, weight, stars line */}
                <div className="flex flex-wrap items-center gap-4 border-b border-gray-100 dark:border-neutral-800 pb-4 mb-4">
                  <span className="font-serif text-2xl font-bold text-gold">
                    ${product.price.toFixed(2)}
                  </span>
                  <span className="text-xs text-gray-400 font-medium">
                    Peso/Vol: <strong className="text-gray-600 dark:text-gray-300">{product.volumeOrWeight}</strong>
                  </span>
                  <div className="flex items-center space-x-0.5">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star
                        key={index}
                        className={`w-3.5 h-3.5 ${
                          index < product.rating
                            ? "fill-gold text-gold"
                            : "text-gray-300 dark:text-neutral-700"
                        }`}
                      />
                    ))}
                    <span className="text-[10px] text-gray-400 font-semibold ml-1">
                      ({product.rating}.0)
                    </span>
                  </div>
                </div>

                {/* Body paragraph description */}
                <p className="text-sm text-gray-600 dark:text-gray-300 font-light tracking-wide leading-relaxed mb-6">
                  {product.description}
                </p>

                {/* Dynamic highlight list */}
                <div className="mb-6">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#111111] dark:text-white block mb-3">
                    Características Destacadas
                  </span>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {product.features.map((feature, i) => (
                      <li key={i} className="flex items-center text-gray-700 dark:text-gray-300">
                        <Sparkles className="w-3.5 h-3.5 text-gold mr-2 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Formula components / Ingredients transparency disclosure */}
                <div className="mb-6 p-3 bg-luxe-nude/40 dark:bg-luxe-dark-cream border border-[#D4AF37]/10">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#111111] dark:text-white flex items-center mb-1.5">
                    <AlertCircle className="w-3.5 h-3.5 text-gold mr-1" />
                    Ingredientes Clave
                  </span>
                  <p className="text-[11px] text-gray-500 dark:text-gray-400 font-light italic leading-relaxed">
                    {product.ingredients}
                  </p>
                </div>
              </div>

              {/* Action row with Add to Cart focus and safety terms */}
              <div className="pt-4 border-t border-gray-100 dark:border-neutral-800 flex flex-col sm:flex-row gap-3 items-center justify-between">
                <p className="text-[10px] text-gray-400 leading-tight max-w-[200px] text-center sm:text-left">
                  * Todos nuestros cosméticos son 100% orgánicos, veganos y hipoalergénicos.
                </p>
                <button
                  onClick={() => {
                    onAddToCart(product);
                    onClose();
                  }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 bg-gold hover:bg-gold-dark text-white text-xs uppercase tracking-widest font-bold transition-all duration-300 shadow-md cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Agregar al Carrito
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
