import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Award,
  Truck,
  ShieldCheck,
  Sparkles,
  UserCheck,
  ChevronUp,
  Mail,
  Phone,
  MapPin,
  Clock,
  Instagram,
  Facebook,
  CheckCircle2,
  Calendar,
  ArrowRight,
  Heart
} from "lucide-react";

import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductCard from "./components/ProductCard";
import ProductDetailModal from "./components/ProductDetailModal";
import Testimonials from "./components/Testimonials";
import Newsletter from "./components/Newsletter";
import CartDrawer from "./components/CartDrawer";

import { PRODUCTS, BENEFITS } from "./data";
import { Product, CartItem } from "./types";

interface ToastNotification {
  id: number;
  text: string;
}

export default function App() {
  // Theme state
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Cart operations state
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Search and view states
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Scroll visibility
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Checkout complete status modal
  const [showCheckoutSuccess, setShowCheckoutSuccess] = useState(false);
  const [placedOrderTotal, setPlacedOrderTotal] = useState(0);

  // Toast notifications array
  const [toasts, setToasts] = useState<ToastNotification[]>([]);

  // Sticky dark theme system initialization
  useEffect(() => {
    // If local system setting is dark, match it or default to light for classic elegance
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [isDarkMode]);

  // Handle scroll trigger back to top button
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Trigger brief floating toast notifications
  const triggerToast = (text: string) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, text }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2800);
  };

  // Cart operations logic
  const handleAddToCart = (product: Product) => {
    setCartItems((prevItems) => {
      const existing = prevItems.find((item) => item.product.id === product.id);
      if (existing) {
        triggerToast(`Se aumentó la cantidad de "${product.name}" en tu bolsa.`);
        return prevItems.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        triggerToast(`"${product.name}" fue agregado a tu bolsa de compra.`);
        return [...prevItems, { product, quantity: 1 }];
      }
    });
  };

  const handleUpdateQuantity = (productId: number, newQty: number) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.product.id === productId ? { ...item, quantity: newQty } : item
      )
    );
  };

  const handleRemoveItem = (productId: number) => {
    const matched = cartItems.find((item) => item.product.id === productId);
    if (matched) {
      triggerToast(`"${matched.product.name}" fue removido de tu bolsa.`);
    }
    setCartItems((prevItems) => prevItems.filter((item) => item.product.id !== productId));
  };

  const handlePlaceOrder = () => {
    const total = cartItems.reduce((acc, curr) => acc + curr.product.price * curr.quantity, 0);
    setPlacedOrderTotal(total);
    setCartItems([]);
    setIsCartOpen(false);
    setShowCheckoutSuccess(true);
  };

  // Filter and search catalog matching
  const filteredProducts = PRODUCTS.filter((item) => {
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const cartTotalCount = cartItems.reduce((acc, curr) => acc + curr.quantity, 0);

  // Dynamic Lucide benefit icon mapping
  const getBenefitIcon = (iconName: string) => {
    const commonStyle = "w-7 h-7 text-gold mb-4 group-hover:scale-110 transition-transform duration-300";
    switch (iconName) {
      case "award":
        return <Award className={commonStyle} />;
      case "truck":
        return <Truck className={commonStyle} />;
      case "shield-check":
        return <ShieldCheck className={commonStyle} />;
      case "sparkles":
        return <Sparkles className={commonStyle} />;
      case "user-check":
        return <UserCheck className={commonStyle} />;
      default:
        return <Award className={commonStyle} />;
    }
  };

  // Scroll helper back to top
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Scroll helper into catalogue grid
  const handleScrollToCatalog = () => {
    const catalog = document.getElementById("catalogo");
    if (catalog) {
      const offset = 80;
      const pos = catalog.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top: pos, behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-luxe-cream dark:bg-charcoal text-charcoal dark:text-gray-100 transition-colors duration-500 overflow-x-hidden selection:bg-[#D4AF37]/30">
      {/* 1. Loader screen element */}
      <Loader />

      {/* 2. Top Navigation header */}
      <Navbar
        cartCount={cartTotalCount}
        onOpenCart={() => setIsCartOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        isDarkMode={isDarkMode}
        onToggleTheme={() => setIsDarkMode(!isDarkMode)}
      />

      {/* 3. Hero Parallax introduction slider */}
      <Hero onCtaClick={handleScrollToCatalog} />

      {/* 4. Categorías Destacadas (Bento / High-fidelity interactive cards) */}
      <section className="py-24 max-w-7xl mx-auto px-6 md:px-10">
        <div className="text-center mb-16">
          <span className="text-[11px] text-gold uppercase tracking-[0.45em] font-extrabold block mb-3">
            Inspiración Pura
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tighter text-charcoal dark:text-white uppercase leading-none">
            Categorías Exclusivas
          </h2>
          <div className="w-16 h-[1.5px] bg-gold mx-auto mt-5 opacity-80" />
        </div>

        {/* Categories grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
          {[
            { tag: "bases", name: "Bases & Polvos", image: "https://images.unsplash.com/photo-1599733589046-10c005739ef0?auto=format&fit=crop&q=80&w=300", count: "2" },
            { tag: "labiales", name: "Labiales Satinados", image: "https://images.unsplash.com/photo-1586776977607-310e9c725c37?auto=format&fit=crop&q=80&w=300", count: "1" },
            { tag: "sombras", name: "Sombras Radiantes", image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&q=80&w=300", count: "1" },
            { tag: "rubores", name: "Rubor Híbrido", image: "https://images.unsplash.com/photo-1631730359575-38e4755d772b?auto=format&fit=crop&q=80&w=300", count: "1" },
            { tag: "iluminadores", name: "Iluminación de Lujo", image: "https://images.unsplash.com/photo-1625093742435-6fa192b6fb10?auto=format&fit=crop&q=80&w=300", count: "2" },
            { tag: "kits", name: "Kits Profesionales", image: "https://images.unsplash.com/photo-1522337581518-1037d7a77e96?auto=format&fit=crop&q=80&w=300", count: "1" },
          ].map((cat) => (
            <div
              key={cat.tag}
              onClick={() => {
                setSelectedCategory(cat.tag);
                handleScrollToCatalog();
              }}
              className={`group relative overflow-hidden aspect-[4/5] rounded-none cursor-pointer shadow-sm border ${
                selectedCategory === cat.tag
                  ? "border-gold shadow-md"
                  : "border-gold/20 dark:border-neutral-800"
              }`}
            >
              {/* Inner back image zoom on hover */}
              <img
                src={cat.image}
                alt={cat.name}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/30 to-transparent opacity-85 group-hover:opacity-95 transition-all duration-300" />
              
              {/* Overlay labels */}
              <div className="absolute bottom-4 left-4 right-4 flex flex-col justify-end text-white">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-bold mb-1">
                  Ver Colección ({cat.count})
                </span>
                <h3 className="font-serif text-sm font-bold tracking-wide group-hover:text-gold transition-colors duration-200 leading-snug">
                  {cat.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Dynamic products list and category search filters */}
      <section id="catalogo" className="py-24 max-w-7xl mx-auto px-6 md:px-10 border-t border-gold/15 scroll-mt-20">
        <div className="text-center mb-16">
          <span className="text-[11px] text-gold uppercase tracking-[0.45em] font-extrabold block mb-3">
            Nuestra Esencia
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tighter text-charcoal dark:text-white uppercase leading-none">
            Nuestros Best Sellers
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400 max-w-sm mx-auto mt-4 font-normal tracking-wide leading-relaxed">
            Fórmulas enriquecidas orgánicamente que se funden de manera imperceptible sobre tu piel brindando un brillo de alfombra roja.
          </p>
          <div className="w-16 h-[1.5px] bg-gold mx-auto mt-5 opacity-80" />
        </div>

        {/* Central Filters row with Bold Typography styles */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {[
            { label: "Ver Todo", tag: "all" },
            { label: "Bases & Polvos", tag: "bases" },
            { label: "Labiales Satinados", tag: "labiales" },
            { label: "Sombras Radiantes", tag: "sombras" },
            { label: "Rubores Premium", tag: "rubores" },
            { label: "Iluminadores Cuarzo", tag: "iluminadores" },
            { label: "Colecciones Oro", tag: "kits" },
          ].map((btn) => (
            <button
              key={btn.tag}
              onClick={() => setSelectedCategory(btn.tag)}
              className={`px-6 py-3 text-[10px] uppercase tracking-[0.25em] font-black rounded-none border transition-all duration-300 cursor-pointer ${
                selectedCategory === btn.tag
                  ? "bg-gold text-black border-gold shadow-md font-black"
                  : "bg-white dark:bg-luxe-gray hover:bg-[#F8E8E8] dark:hover:bg-neutral-800 text-charcoal dark:text-white border-[#D4AF37]/20"
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Active query status indicator */}
        {(searchQuery || selectedCategory !== "all") && (
          <div className="flex items-center justify-between text-xs text-gray-500 mb-6 bg-white dark:bg-luxe-gray border border-[#D4AF37]/15 p-4">
            <div>
              Mostrando <strong className="text-gold">{filteredProducts.length}</strong> productos
              {searchQuery && (
                <span> para la consulta: <em className="text-charcoal dark:text-white">"{searchQuery}"</em></span>
              )}
              {selectedCategory !== "all" && (
                <span> en la categoría <strong className="capitalize text-charcoal dark:text-white">"{selectedCategory}"</strong></span>
              )}
            </div>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("all");
              }}
              className="text-[10px] uppercase tracking-widest font-bold text-red-500 hover:underline"
            >
              Limpiar Filtros
            </button>
          </div>
        )}

        {/* Core Products Catalogue Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-16 text-center border border-dashed border-[#D4AF37]/25 rounded-xs p-8 bg-white dark:bg-[#1C1C1C]">
            <Sparkles className="w-10 h-10 text-gold/30 mx-auto mb-4" />
            <p className="font-serif text-base font-semibold text-charcoal dark:text-white">
              No hemos hallado coincidencias de lujo
            </p>
            <p className="text-xs text-gray-400 font-light mt-1 max-w-sm mx-auto">
              Intenta reajustando la consulta de búsqueda o seleccionando otra categoría en el menú superior.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("all");
              }}
              className="mt-4 px-6 py-2.5 bg-gold text-white text-[10px] uppercase tracking-widest font-bold hover:bg-gold-dark transition-colors duration-200"
            >
              Restablecer Catálogo
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
                onOpenDetails={setSelectedProduct}
              />
            ))}
          </div>
        )}
      </section>

      {/* 6. Colección Exclusiva (Luxury Promotional Banner & visual callouts) */}
      <section id="colecciones" className="py-24 bg-[#111111] text-white relative overflow-hidden border-y border-gold/20">
        <div
          className="absolute inset-0 opacity-[0.25] mix-blend-overlay z-0"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&q=80&w=1920')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute top-0 right-0 w-[45vw] h-[45vw] bg-gold/10 rounded-full blur-[150px] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-[11px] text-gold uppercase tracking-[0.45em] font-extrabold block">
              Lanzamiento Especial
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-tighter leading-none text-white uppercase">
              Colección Glamour Esencial 2026
            </h2>
            <p className="text-sm text-gray-300 font-light tracking-wide leading-relaxed max-w-lg">
              Una oda sublime a la luz. Experimenta pigmentos cromados puros y mantecas botánicas selectas diseñadas en París para encapsular destellos deslumbrantes duraderos sobre cualquier tono cutáneo.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-4 text-xs font-semibold tracking-[0.15em] uppercase text-gold">
              <div className="flex items-center space-x-3">
                <div className="w-9 h-9 rounded-none border border-gold/45 flex items-center justify-center text-gold bg-black/60">
                  <Calendar className="w-4 h-4" />
                </div>
                <span className="text-white">Edición Exclusiva</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-9 h-9 rounded-none border border-gold/45 flex items-center justify-center text-gold bg-black/60">
                  <Sparkles className="w-4 h-4" />
                </div>
                <span className="text-white">Fórmula de Cuarzo</span>
              </div>
            </div>

            <div className="pt-6">
              <button
                onClick={() => {
                  setSelectedCategory("kits");
                  handleScrollToCatalog();
                }}
                className="group inline-flex items-center justify-center gap-3 px-10 py-4.5 bg-gold hover:bg-white text-black text-xs uppercase tracking-[0.25em] font-black rounded-none transition-all duration-300 cursor-pointer shadow-lg"
              >
                <span>Explorar Colección de Lujo</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          {/* Luxury bento collage display */}
          <div className="relative aspect-[4/3] rounded-none overflow-hidden hidden lg:block border border-gold/35 shadow-2.5xl">
            <img
              src="https://images.unsplash.com/photo-1599733589046-10c005739ef0?auto=format&fit=crop&q=80&w=900"
              alt="Editorial Colección Glamour"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-charcoal/25" />
            <div className="absolute bottom-6 left-6 right-6 p-5 bg-charcoal/90 block backdrop-blur-md border border-gold/25">
              <span className="text-[10px] uppercase tracking-[0.2em] text-gold block font-bold mb-1.5">
                La Muestra del Creador
              </span>
              <p className="font-serif text-sm text-neutral-200 font-medium italic">
                "La luz es el contorno que esculpe el alma de tu delicada presencia."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Sección de Beneficios (Fine icons grid with dynamic animation hover effects) */}
      <section className="py-24 max-w-7xl mx-auto px-6 md:px-10 text-center">
        <div className="text-center mb-16">
          <span className="text-[11px] text-gold uppercase tracking-[0.45em] font-extrabold block mb-3">
            Nuestro Compromiso
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tighter text-charcoal dark:text-white uppercase leading-none">
            Beneficios Exclusivos
          </h2>
          <div className="w-16 h-[1.5px] bg-gold mx-auto mt-5 opacity-80" />
        </div>

        {/* Benefits cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6">
          {BENEFITS.map((benefit) => (
            <div
              key={benefit.id}
              className="group bg-white dark:bg-[#1E1E1E] border border-gold/20 p-8 rounded-none hover:border-gold hover:shadow-[0_12px_40px_rgba(212,175,55,0.1)] transition-all duration-350 flex flex-col items-center"
            >
              {getBenefitIcon(benefit.iconName)}
              <h3 className="font-serif text-[13px] font-bold uppercase tracking-wider text-charcoal dark:text-white mb-2 group-hover:text-gold transition-colors duration-250">
                {benefit.title}
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 font-light leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 8. Experiencia de Clientas (Testimonial Auto Sliding Carousel) */}
      <Testimonials />

      {/* 9. VIP Newsletter membership program */}
      <Newsletter />

      {/* 10. Nosotros / About block */}
      <section id="nosotros" className="py-24 max-w-7xl mx-auto px-6 md:px-10 border-t border-gold/15 scroll-mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Photos split */}
          <div className="relative aspect-video lg:aspect-square bg-[#FCF8F8] dark:bg-luxe-gray rounded-none overflow-hidden border border-gold/20 shadow-md">
            <img
              src="https://images.unsplash.com/photo-1522338223662-4217316715b9?auto=format&fit=crop&q=80&w=900"
              alt="Nosotros J & M. Glows Cosmetics"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent" />
          </div>

          {/* Info split text */}
          <div className="space-y-6">
            <span className="text-[11px] text-gold uppercase tracking-[0.45em] font-extrabold block">
              Artesanos de la Belleza
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tighter text-charcoal dark:text-white uppercase leading-none">
              Acerca de J & M. Glows
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 font-normal tracking-wide leading-relaxed">
              Establecida en 2024 con la ambición de fusionar la alta costura parisina con la pureza biológica. En J & M. Glows, rechazamos las fórmulas genéricas masivas en favor de pequeños lotes artesanales refinados meticulosamente.
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 font-normal tracking-wide leading-relaxed">
              Cada labial, polvo translúcido e iluminador contiene extractos florales certificados e infusión peptídica nutritiva. Es el tributo definitivo para que realces el halo de sofisticación estelar que siempre te acompaña.
            </p>

            <div className="pt-4 flex items-center space-x-6 border-t border-gold/15">
              <div>
                <span className="font-serif text-2xl sm:text-3xl font-extrabold text-gold">100%</span>
                <span className="text-[10px] text-gray-400 dark:text-gray-400 uppercase tracking-widest block font-bold mt-1">
                  Libre de crueldad
                </span>
              </div>
              <div className="h-8 w-[1px] bg-gold/30" />
              <div>
                <span className="font-serif text-2xl sm:text-3xl font-extrabold text-gold">0%</span>
                <span className="text-[10px] text-gray-400 dark:text-gray-400 uppercase tracking-widest block font-bold mt-1">
                  Químicos Tóxicos
                </span>
              </div>
              <div className="h-8 w-[1px] bg-gold/30" />
              <div>
                <span className="font-serif text-2xl sm:text-3xl font-extrabold text-gold">VIP</span>
                <span className="text-[10px] text-gray-400 dark:text-gray-400 uppercase tracking-widest block font-bold mt-1">
                  Alta Costura
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. Contacto / Inquiries card */}
      <section id="contacto" className="py-24 bg-luxe-cream dark:bg-luxe-gray/40 border-t border-gold/15 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="text-center mb-16">
            <span className="text-[11px] text-gold uppercase tracking-[0.45em] font-extrabold block mb-3">
              Conversar
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tighter text-charcoal dark:text-white uppercase leading-none">
              Atención Particular VIP
            </h2>
            <div className="w-16 h-[1.5px] bg-gold mx-auto mt-5 opacity-80" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* 1. Direccion card */}
            <div className="bg-white dark:bg-[#1E1E1E] p-8 border border-gold/20 rounded-none flex flex-col items-center text-center hover:border-gold transition-all duration-300">
              <div className="w-12 h-12 rounded-none border border-gold/40 flex items-center justify-center text-gold mb-5 bg-charcoal/5">
                <MapPin className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-sm font-bold text-charcoal dark:text-white uppercase tracking-[0.15em] mb-2.5">
                Atelier Principal
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 font-medium leading-relaxed">
                Avenida de la Reforma 405 • Ciudad de México, MX
              </p>
            </div>

            {/* 2. Email inquiries */}
            <div className="bg-white dark:bg-[#1E1E1E] p-8 border border-gold/20 rounded-none flex flex-col items-center text-center hover:border-gold transition-all duration-300">
              <div className="w-12 h-12 rounded-none border border-gold/40 flex items-center justify-center text-gold mb-5 bg-charcoal/5">
                <Mail className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-sm font-bold text-charcoal dark:text-white uppercase tracking-[0.15em] mb-2.5">
                Consultas Especiales
              </h3>
              <p className="text-sm text-gold font-bold tracking-wide leading-relaxed">
                boutique@jmglows.com
              </p>
              <p className="text-[10px] text-gray-400 mt-1.5 font-medium">
                Garantizamos respuesta VIP en menos de 2 horas hábiles.
              </p>
            </div>

            {/* 3. Telephone schedules */}
            <div className="bg-white dark:bg-[#1E1E1E] p-8 border border-gold/20 rounded-none flex flex-col items-center text-center hover:border-gold transition-all duration-300">
              <div className="w-12 h-12 rounded-none border border-gold/40 flex items-center justify-center text-gold mb-5 bg-charcoal/5">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-sm font-bold text-charcoal dark:text-white uppercase tracking-[0.15em] mb-2.5">
                Horario Concierge
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 font-medium leading-relaxed">
                Lunes a Sábado: 09:00 - 20:00
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 font-medium mt-0.5 animate-pulse">
                Domingos: Cerrado
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 12. Majestic Footer */}
      <footer className="bg-charcoal text-white pt-16 pb-8 border-t border-[#D4AF37]/20 relative z-10">
        <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand col */}
          <div className="space-y-4 md:col-span-2">
            <h3 className="font-serif text-xl sm:text-2xl font-bold tracking-widest text-[#FFFFFF]">
              J & M. <span className="text-gold font-medium">Glows</span>
            </h3>
            <p className="text-xs text-gray-400 font-light tracking-wide leading-relaxed max-w-sm">
              Lujo estrafalario, ética incorruptible y brillos estelares. Descubre el arte de resaltar tu delicada presencia con nuestra cosmética de alfombra roja.
            </p>
            <div className="flex space-x-3 pt-2">
              <a href="#" className="p-2 border border-white/15 hover:border-gold rounded-full text-gray-400 hover:text-gold transition-colors duration-200">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 border border-white/15 hover:border-gold rounded-full text-gray-400 hover:text-gold transition-colors duration-200">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm font-semibold uppercase tracking-wider text-gold">
              Navegación
            </h4>
            <ul className="space-y-2 text-xs text-gray-400 font-light">
              <li>
                <a href="#inicio" className="hover:text-gold transition-colors">Inicio</a>
              </li>
              <li>
                <a href="#productos" className="hover:text-gold transition-colors">Productos Best Sellers</a>
              </li>
              <li>
                <a href="#colecciones" className="hover:text-gold transition-colors">Colecciones 2026</a>
              </li>
              <li>
                <a href="#nosotros" className="hover:text-gold transition-colors">Nosotros</a>
              </li>
            </ul>
          </div>

          {/* Legal / Customer Service */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm font-semibold uppercase tracking-wider text-gold">
              Atención Particular
            </h4>
            <ul className="space-y-2 text-xs text-gray-400 font-light">
              <li>Política de Envíos Express</li>
              <li>Devoluciones de Lujo</li>
              <li>Términos y Condiciones</li>
              <li>Políticas de Privacidad</li>
            </ul>
          </div>
        </div>

        {/* Brand signature and copyrights */}
        <div className="max-w-7xl mx-auto px-6 md:px-10 pt-8 flex flex-col sm:flex-row items-center justify-between text-[10px] text-gray-500 font-light tracking-widest uppercase">
          <p>
            &copy; {new Date().getFullYear()} J & M. Glows Cosmetics. Todos los derechos reservados.
          </p>
          <p className="flex items-center gap-1 mt-2 sm:mt-0">
            Artesanía cosmética refinada con <Heart className="w-2.5 h-2.5 text-rose-600 fill-rose-600" /> para ti.
          </p>
        </div>
      </footer>

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Cart Drawer element */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onPlaceOrder={handlePlaceOrder}
      />

      {/* 13. Back to top button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 15 }}
            onClick={handleScrollToTop}
            className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-30 p-3 bg-gold hover:bg-gold-dark text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 pointer-events-auto cursor-pointer border border-white/20"
            aria-label="Volver arriba"
          >
            <ChevronUp className="w-5 h-5 pointer-events-none" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* 14. Toast messages display absolute list in top right zone */}
      <div className="fixed top-24 right-4 md:right-8 z-50 flex flex-col gap-2 pointer-events-none">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 50, y: -10 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              exit={{ opacity: 0, x: 50, scale: 0.95 }}
              transition={{ type: "spring", damping: 18 }}
              className="px-5 py-3.5 bg-white dark:bg-[#1E1E1E] text-charcoal dark:text-white border border-[#D4AF37]/45 rounded-sm shadow-xl flex items-center space-x-3 max-w-sm pointer-events-auto"
            >
              <div className="w-5 h-5 bg-gold/15 rounded-full flex items-center justify-center text-gold flex-shrink-0">
                <Sparkles className="w-3 h-3" />
              </div>
              <p className="text-xs font-semibold tracking-wide leading-snug">{toast.text}</p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* 15. Checkout Success Modal Panel */}
      <AnimatePresence>
        {showCheckoutSuccess && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowCheckoutSuccess(false)}
              className="absolute inset-0 bg-[#111111]/85 backdrop-blur-md cursor-pointer"
            />
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 20 }}
              className="relative w-full max-w-lg bg-white dark:bg-[#1E1E1E] border border-gold p-8 sm:p-10 text-center shadow-2xl rounded-sm z-10"
            >
              <div className="w-16 h-16 bg-gold/15 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-8 h-8 text-gold animate-bounce" />
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold tracking-wide text-charcoal dark:text-white mb-3">
                ¡Pedido de Lujo Recibido!
              </h3>
              <p className="text-xs uppercase tracking-[0.2em] text-gold font-semibold mb-6">
                Total Registrado: ${placedOrderTotal.toFixed(2)}
              </p>
              
              <p className="text-sm text-gray-500 dark:text-gray-400 font-light leading-relaxed mb-6">
                Nuestros artesanos han iniciado la preparación de tu cofre de J & M. Glows Cosmetics. Te mantendremos informada de cada actualización express de transporte.
              </p>

              <div className="p-4 bg-luxe-cream dark:bg-charcoal border border-[#D4AF37]/15 rounded-xs text-xs font-light tracking-wide text-gray-500 dark:text-gray-300 space-y-1">
                <p>Dirección de Envío: <strong className="text-charcoal dark:text-white">Boutique VIP Registrada</strong></p>
                <p>Tiempo de Entrega: <strong className="text-charcoal dark:text-white">1-2 Días Hábiles Express</strong></p>
                <p>Código de Rastreo: <strong className="text-gold">JM-GLOW-2026</strong></p>
              </div>

              <button
                onClick={() => setShowCheckoutSuccess(false)}
                className="mt-8 px-8 py-3 bg-gold hover:bg-gold-dark text-white text-xs uppercase tracking-widest font-bold select-none cursor-pointer w-full"
              >
                Cerrar Confirmación
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
