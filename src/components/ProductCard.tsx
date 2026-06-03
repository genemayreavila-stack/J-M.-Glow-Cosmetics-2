import React from "react";
import { Product } from "../types";
import { Star, ShoppingCart, Eye } from "lucide-react";

interface ProductCardProps {
  key?: React.Key;
  product: Product;
  onAddToCart: (product: Product) => void;
  onOpenDetails: (product: Product) => void;
}

export default function ProductCard({
  product,
  onAddToCart,
  onOpenDetails,
}: ProductCardProps) {
  return (
    <div className="group relative flex flex-col justify-between overflow-hidden bg-white dark:bg-charcoal border border-gold/20 rounded-none p-5 transition-all duration-350 hover:shadow-[0_15px_40px_rgba(212,175,55,0.12)] hover:border-gold hover:-translate-y-1">
      {/* Best Seller ribbon banner */}
      {product.isBestSeller && (
        <span className="absolute top-4 left-4 z-10 bg-gold text-[#111111] text-[9px] uppercase tracking-[0.2em] font-bold px-3.5 py-1.5 rounded-none">
          Best Seller
        </span>
      )}

      {/* Product Image and Overlay triggers */}
      <div className="relative overflow-hidden aspect-square bg-[#FCF8F8] dark:bg-[#1E1E1E] rounded-none mb-4 border border-gray-100 dark:border-neutral-900">
        <img
          src={product.img}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Quick view details overlay */}
        <div className="absolute inset-0 bg-charcoal/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <button
            onClick={() => onOpenDetails(product)}
            className="p-3 bg-white hover:bg-gold text-charcoal hover:text-black rounded-none shadow-lg transition-colors duration-300 cursor-pointer"
            aria-label={`Ver detalles de ${product.name}`}
            title="Ver detalles"
          >
            <Eye className="w-4 h-4" />
          </button>
          <button
            onClick={() => onAddToCart(product)}
            className="p-3 bg-white hover:bg-charcoal text-[#D4AF37] hover:text-white rounded-none shadow-lg transition-colors duration-300 cursor-pointer"
            aria-label={`Agregar ${product.name} al carrito`}
            title="Agregar al carrito"
          >
            <ShoppingCart className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Product textual details */}
      <div className="flex-grow flex flex-col justify-between">
        <div>
          {/* Category title */}
          <span className="text-[10px] text-gold uppercase tracking-[0.25em] font-bold block mb-1.5">
            {product.category}
          </span>

          {/* Name clickable to view details */}
          <h3
            onClick={() => onOpenDetails(product)}
            className="font-serif text-lg font-bold text-charcoal dark:text-white hover:text-gold cursor-pointer transition-colors duration-200 line-clamp-1"
          >
            {product.name}
          </h3>

          {/* Weight */}
          <span className="text-[10px] text-gray-500 font-medium block mt-1">
            Volumen: {product.volumeOrWeight}
          </span>

          {/* Rating stars */}
          <div className="flex items-center space-x-1 mt-2 mb-3">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star
                key={index}
                className={`w-3.5 h-3.5 ${
                  index < product.rating
                    ? "fill-[#D4AF37] text-[#D4AF37]"
                    : "text-gray-300 dark:text-neutral-700"
                }`}
              />
            ))}
            <span className="text-[10px] text-gray-400 font-semibold ml-1">
              ({product.rating}.0)
            </span>
          </div>
        </div>

        {/* Pricing and Action button row */}
        <div className="flex items-center justify-between border-t border-gray-100 dark:border-neutral-800 pt-3 mt-1">
          <span className="font-serif text-xl font-bold tracking-tight text-charcoal dark:text-white">
            ${product.price.toFixed(2)}
          </span>
          
          <button
            onClick={() => onAddToCart(product)}
            className="text-xs uppercase tracking-[0.2em] font-black text-gold hover:text-charcoal dark:hover:text-white transition-all duration-200 cursor-pointer"
          >
            + Agregar
          </button>
        </div>
      </div>
    </div>
  );
}
