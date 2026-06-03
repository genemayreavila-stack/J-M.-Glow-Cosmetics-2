import React, { useState, useEffect } from "react";
import { Search, Moon, Sun, ShoppingBag, Menu, X } from "lucide-react";

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
}

export default function Navbar({
  cartCount,
  onOpenCart,
  searchQuery,
  onSearchChange,
  isDarkMode,
  onToggleTheme,
}: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <header
      id="header"
      className={`fixed top-0 left-0 right-0 w-full z-40 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 dark:bg-[#111111]/95 shadow-md py-3 backdrop-blur-md border-b border-[#D4AF37]/15"
          : "bg-gradient-to-b from-[#111111]/60 to-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between">
        {/* Elegant Logo */}
        <div className="logo flex-shrink-0">
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("inicio");
            }}
            className="font-serif text-xl sm:text-2xl font-bold tracking-[0.1em] text-white transition-colors duration-300"
            style={{ color: isScrolled ? "var(--color-charcoal)" : "#FFFFFF" }}
          >
            J & M. <span className="text-gold font-medium">Glows</span>
          </a>
        </div>

        {/* Desktop Menu navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {[
            { label: "Inicio", id: "inicio" },
            { label: "Productos", id: "productos" },
            { label: "Colecciones", id: "colecciones" },
            { label: "Nosotros", id: "nosotros" },
            { label: "Contacto", id: "contacto" },
          ].map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(item.id);
              }}
              className={`text-xs uppercase tracking-[0.2em] font-semibold transition-all duration-300 hover:text-gold ${
                isScrolled
                  ? "text-charcoal dark:text-white"
                  : "text-white"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Nav Toolbar Items */}
        <div className="flex items-center space-x-3 sm:space-x-5">
          {/* Live Search Toggle */}
          <div className="relative">
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="p-2 transition-colors duration-200 outline-none hover:text-gold"
              style={{ color: isScrolled ? "var(--color-charcoal)" : "#FFFFFF" }}
              aria-label="Abrir buscador"
            >
              <Search className="w-5 h-5" />
            </button>
          </div>

          {/* Theme switcher */}
          <button
            onClick={onToggleTheme}
            className="p-2 transition-colors duration-200 outline-none hover:text-gold"
            style={{ color: isScrolled ? "var(--color-charcoal)" : "#FFFFFF" }}
            aria-label="Cambiar modo claro oscuro"
          >
            {isDarkMode ? <Sun className="w-5 h-5 text-gold" /> : <Moon className="w-5 h-5" />}
          </button>

          {/* Real-time Shopping cart bag indicator */}
          <button
            onClick={onOpenCart}
            className="relative p-2 transition-colors duration-200 outline-none hover:text-gold"
            style={{ color: isScrolled ? "var(--color-charcoal)" : "#FFFFFF" }}
            aria-label="Ver carrito"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-gold text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border border-white dark:border-charcoal shadow-sm transition-transform duration-300 scale-110">
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile Hamburguer trigger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 transition-colors duration-200 outline-none hover:text-gold"
            style={{ color: isScrolled ? "var(--color-charcoal)" : "#FFFFFF" }}
            aria-label="Menú móvil"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Expandable Search Input drawer */}
      {isSearchOpen && (
        <div className="w-full bg-white dark:bg-luxe-gray border-t border-[#D4AF37]/20 py-4 px-6 md:px-10 transition-all duration-300">
          <div className="max-w-xl mx-auto flex items-center gap-3">
            <Search className="w-5 h-5 text-gold" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Buscar productos de alta gama (p. ej. 'foundation', 'lipstick')..."
              className="w-full bg-transparent text-charcoal dark:text-white border-b border-[#D4AF37]/30 focus:border-gold py-1 px-2 text-sm outline-none font-sans placeholder-gray-400 dark:placeholder-gray-500"
              autoFocus
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange("")}
                className="text-xs text-rose-500 hover:underline px-2"
              >
                Limpiar
              </button>
            )}
            <button
              onClick={() => {
                setIsSearchOpen(false);
                onSearchChange("");
              }}
              className="text-charcoal dark:text-white hover:text-gold"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* Mobile Menu Panel */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 w-full bg-white dark:bg-luxe-gray shadow-xl border-t border-gray-100 dark:border-neutral-800 py-6 px-8 flex flex-col space-y-4 animate-fadeIn">
          {[
            { label: "Inicio", id: "inicio" },
            { label: "Productos", id: "productos" },
            { label: "Colecciones", id: "colecciones" },
            { label: "Nosotros", id: "nosotros" },
            { label: "Contacto", id: "contacto" },
          ].map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(item.id);
              }}
              className="text-sm font-semibold uppercase tracking-widest text-charcoal dark:text-white hover:text-gold border-b border-[#D4AF37]/10 pb-2 transition-all duration-200"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
