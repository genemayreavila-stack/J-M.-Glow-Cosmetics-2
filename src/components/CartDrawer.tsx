import React from "react";
import { CartItem, Product } from "../types";
import { X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: number, newQty: number) => void;
  onRemoveItem: (productId: number) => void;
  onPlaceOrder: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onPlaceOrder,
}: CartDrawerProps) {
  const totalPrice = cartItems.reduce(
    (acc, curr) => acc + curr.product.price * curr.quantity,
    0
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop screen dark overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#111111]/70 backdrop-blur-xs cursor-pointer"
          />

          {/* Sidebar Drawer container panel */}
          <div className="absolute inset-y-0 right-0 max-w-full flex">
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.4, ease: "easeInOut" }}
              className="w-screen max-w-md bg-white dark:bg-charcoal border-l border-[#D4AF37]/20 flex flex-col shadow-2xl relative"
            >
              {/* Header bar */}
              <div className="p-6 bg-charcoal text-white flex items-center justify-between border-b border-[#D4AF37]/20">
                <div className="flex items-center space-x-3">
                  <ShoppingBag className="w-5 h-5 text-gold" />
                  <h2 className="font-serif text-lg font-bold uppercase tracking-wider">
                    Bolsa de Compra
                  </h2>
                </div>
                <button
                  onClick={onClose}
                  className="p-1.5 focus:outline-none hover:text-gold transition-colors duration-250 cursor-pointer"
                  aria-label="Cerrar bolsa"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Items scroll zone */}
              <div className="flex-grow p-6 overflow-y-auto space-y-6">
                {cartItems.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-luxe-nude dark:bg-[#1E1E1E] flex items-center justify-center text-gold">
                      <ShoppingBag className="w-6 h-6" />
                    </div>
                    <p className="font-serif text-base font-semibold text-charcoal dark:text-white">
                      Tu bolsa está vacía
                    </p>
                    <p className="text-xs text-gray-400 font-light max-w-[240px]">
                      Añade productos de nuestras colecciones para comenzar a brillar.
                    </p>
                    <button
                      onClick={onClose}
                      className="text-xs uppercase tracking-widest font-bold text-gold underline hover:text-charcoal dark:hover:text-white transition-colors duration-200 mt-2 cursor-pointer"
                    >
                      Seguir explorando
                    </button>
                  </div>
                ) : (
                  cartItems.map((item) => (
                    <div
                      key={item.product.id}
                      className="flex items-center gap-4 pb-4 border-b border-gray-100 dark:border-neutral-800"
                    >
                      {/* Product small photo preview */}
                      <img
                        src={item.product.img}
                        alt={item.product.name}
                        className="w-16 h-16 object-cover rounded-xs border border-[#D4AF37]/10"
                      />

                      {/* Info & Quantity controls combined */}
                      <div className="flex-grow flex flex-col justify-between">
                        <div>
                          <span className="text-[9px] text-[#D4AF37] uppercase tracking-widest font-medium">
                            {item.product.category}
                          </span>
                          <h4 className="font-serif text-sm font-semibold text-charcoal dark:text-white line-clamp-1">
                            {item.product.name}
                          </h4>
                          <span className="text-xs text-gold font-bold block mt-0.5">
                            ${item.product.price.toFixed(2)}
                          </span>
                        </div>

                        {/* Adjust qty trigger widgets row */}
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center border border-[#D4AF37]/20 rounded-xs overflow-hidden">
                            <button
                              onClick={() => {
                                if (item.quantity > 1) {
                                  onUpdateQuantity(item.product.id, item.quantity - 1);
                                } else {
                                  onRemoveItem(item.product.id);
                                }
                              }}
                              className="px-2 py-1 text-[#111111] dark:text-white hover:bg-gold hover:text-white transition-colors duration-150 cursor-pointer text-xs"
                              aria-label="Disminuir cantidad"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-3 text-xs font-semibold text-charcoal dark:text-white bg-luxe-cream dark:bg-luxe-gray">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                onUpdateQuantity(item.product.id, item.quantity + 1)
                              }
                              className="px-2 py-1 text-[#111111] dark:text-white hover:bg-gold hover:text-white transition-colors duration-150 cursor-pointer text-xs"
                              aria-label="Aumentar cantidad"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          {/* Instant clean trash button */}
                          <button
                            onClick={() => onRemoveItem(item.product.id)}
                            className="text-gray-400 hover:text-rose-500 transition-colors duration-150 cursor-pointer"
                            aria-label={`Quitar ${item.product.name}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Bottom calculations and placement controls */}
              {cartItems.length > 0 && (
                <div className="p-6 bg-luxe-cream dark:bg-[#1E1E1E] border-t border-[#D4AF37]/15">
                  <div className="space-y-1.5 mb-6">
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>Subtotal</span>
                      <span>${totalPrice.toFixed(2)}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>Envío de Lujo</span>
                      <span className="text-emerald-600 font-semibold uppercase tracking-widest text-[9px]">
                        Gratis
                      </span>
                    </div>
                    <div className="flex items-center justify-between border-t border-[#D4AF37]/20 pt-3 text-sm">
                      <span className="font-semibold text-charcoal dark:text-white uppercase tracking-wider">
                        Total Estimado
                      </span>
                      <span className="font-serif text-lg font-bold text-gold">
                        ${totalPrice.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={onPlaceOrder}
                    className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 bg-gold hover:bg-gold-dark text-white text-xs uppercase tracking-[0.25em] font-bold rounded-xs transition-all duration-300 shadow-md cursor-pointer"
                  >
                    Finalizar Pedido de Lujo
                  </button>
                  <p className="text-[9px] text-gray-400 text-center mt-3 leading-snug">
                    Al confirmar, serás guiado de forma segura a través de nuestra pasarela cifrada de alta confianza.
                  </p>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
