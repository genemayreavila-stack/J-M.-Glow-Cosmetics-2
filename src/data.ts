import { Product, Testimonial, Benefit } from "./types";

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Velvet Luxe Foundation",
    price: 55.00,
    description: "Una base fluida de alta cobertura con acabado mate aterciopelado que hidrata la piel durante 24 horas. Formulado con micropigmentos reflectores de luz y extracto de rosa blanca.",
    category: "bases",
    rating: 5,
    img: "https://images.unsplash.com/photo-1625093742435-6fa192b6fb10?auto=format&fit=crop&q=80&w=600",
    volumeOrWeight: "30 ml",
    features: ["Control de brillo", "Ácido Hialurónico", "Cobertura construible"],
    ingredients: "Agua purificada, Dimeticona, Extracto de Rosa Galica, Ácido Hialurónico, Dióxido de Titanio, Glicerina orgánica, Tocoferol (Vitamina E).",
    isBestSeller: true
  },
  {
    id: 2,
    name: "Diamond Glow Highlighter",
    price: 42.00,
    description: "Iluminador sedoso ultraligero que aporta un brillo prismático multidimensional incomparable. Crea un efecto de piel húmeda y jugosa al instante.",
    category: "iluminadores",
    rating: 5,
    img: "https://images.unsplash.com/photo-1522338223662-4217316715b9?auto=format&fit=crop&q=80&w=600",
    volumeOrWeight: "8 g",
    features: ["Destellos ultrafinos", "Efecto mojado", "Larga duración hasta 12h"],
    ingredients: "Mica, Escualeno vegetal, Silicato de magnesio, Extracto de perla natural, Aceite de semilla de Jojoba.",
    isBestSeller: true
  },
  {
    id: 3,
    name: "Royal Matte Lipstick",
    price: 28.00,
    description: "Labial líquido ultra-saturado que se desliza como seda y se fija en un mate aterciopelado sumamente duradero, sin resecar ni cuartear los labios.",
    category: "labiales",
    rating: 4,
    img: "https://images.unsplash.com/photo-1586776977607-310e9c725c37?auto=format&fit=crop&q=80&w=600",
    volumeOrWeight: "4.5 ml",
    features: ["Fórmula hidratante", "No transferible", "Pigmentación extrema"],
    ingredients: "Isododecano, Manteca de Karité, Aceite de Argán, Sílice, Pigmentos minerales orgánicos, Cera de abeja sintética.",
    isBestSeller: true
  },
  {
    id: 4,
    name: "Golden Eyeshadow Palette",
    price: 65.00,
    description: "Paleta de sombras de edición limitada inspirada en los atardeceres dorados de la Costa Azul. Contiene 12 tonos espectaculares mate, satinados y metalizados cromados.",
    category: "sombras",
    rating: 5,
    img: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&q=80&w=600",
    volumeOrWeight: "15 g",
    features: ["Fórmula cremosa", "Mínimo residuo", "Espejo premium integrado"],
    ingredients: "Talc, Mica refinada, Aceite de Coco fraccionado, Zinc Estearato, Tocoferol, Extracto de hoja de Romero.",
    isBestSeller: true
  },
  {
    id: 5,
    name: "Silk Finish Powder",
    price: 35.00,
    description: "Polvo translúcido ultrafino que sella el maquillaje con un filtro de aire desvanecedor. Controla la grasa facial de forma discreta sin blanquear ni reflejar en fotos.",
    category: "bases",
    rating: 4,
    img: "https://images.unsplash.com/photo-1503236123135-083567c91674?auto=format&fit=crop&q=80&w=600",
    volumeOrWeight: "10 g",
    features: ["Cero Flashback", "Almidón de maíz modificado", "Filtro difuminador"],
    ingredients: "Extracto de Bambú, Polvo de Arroz, Almidón purificado, Caolín, Vitamina C liposomal.",
    isBestSeller: false
  },
  {
    id: 6,
    name: "Satin Flush Blush",
    price: 32.00,
    description: "Rubor híbrido en crema-polvo que ofrece un sutil rubor natural y saludable. Se funde perfectamente sobre la piel dejándola fresca, luminosa y radiante.",
    category: "rubores",
    rating: 5,
    img: "https://images.unsplash.com/photo-1631730359575-38e4755d772b?auto=format&fit=crop&q=80&w=600",
    volumeOrWeight: "6 g",
    features: ["Acabado radiante natural", "Difuminación impecable", "Apto para pieles sensibles"],
    ingredients: "Cera de Candelilla, Triglicérido Caprílico, Sílice, Extracto de caléndula, Tocoferol.",
    isBestSeller: false
  },
  {
    id: 7,
    name: "Rose Quartz Shimmer Oil",
    price: 48.00,
    description: "Aceite seco corporal y facial con oro rosa de 24k suspendido. Deja un rastro de luz celestial y fragancia de jazmín blanco en toda tu piel.",
    category: "iluminadores",
    rating: 5,
    img: "https://images.unsplash.com/photo-1608248597481-496100c8c836?auto=format&fit=crop&q=80&w=600",
    volumeOrWeight: "50 ml",
    features: ["Efecto satinado nutritivo", "Rápida absorción", "Frasco de vidrio de Murano"],
    ingredients: "Aceite de Camelia, Aceite de Macadamia, Partículas perfumadas de Cuarzo Rosa, Oro coloidal 24k.",
    isBestSeller: false
  },
  {
    id: 8,
    name: "Luxury Makeup Artist Kit",
    price: 180.00,
    description: "El cofre definitivo de J & M. Glows Cosmetics. Incluye nuestra base Velvet de elección, el Diamond Glow, dos labiales mate, y una brocha angular de cerdas de seda de cachemira.",
    category: "kits",
    rating: 5,
    img: "https://images.unsplash.com/photo-1522337581518-1037d7a77e96?auto=format&fit=crop&q=80&w=600",
    volumeOrWeight: "5 piezas",
    features: ["Ahorro del 25%", "Estuche de piel vegana", "Mini paleta complementaria"],
    ingredients: "Ver lista completa de ingredientes individuales detallados en cada folleto incluido.",
    isBestSeller: true
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    stars: 5,
    comment: "Excelente calidad y presentación indiscutible. El Velvet Foundation deja mi piel sedosa con un acabado radiante que dura todo el día sin resecar.",
    author: "Elena Rodríguez",
    date: "Hace 2 días"
  },
  {
    id: 2,
    stars: 5,
    comment: "El iluminador Diamond Glow superó con creces mis expectativas. Tiene una textura fina que no acentúa las líneas y brilla de manera espectacular.",
    author: "Sofía Valenzuela",
    date: "Hace 1 semana"
  },
  {
    id: 3,
    stars: 5,
    comment: "La entrega fue sumamente rápida y el empaque es una verdadera obra de arte. Se nota el esmero y el lujo de la marca en cada detalle.",
    author: "Isabella Martinez",
    date: "Hace 3 semanas"
  },
  {
    id: 4,
    stars: 5,
    comment: "He reemplazado todas mis paletas por la Golden Eyeshadow Palette. Los tonos son súper cremosos, altamente pigmentados y se difuminan como ensueño.",
    author: "Victoria de la Garza",
    date: "Hace 1 mes"
  }
];

export const BENEFITS: Benefit[] = [
  {
    id: 1,
    iconName: "award",
    title: "Calidad Premium",
    description: "Ingredientes orgánicos certificados dermatológicamente probados y libres de crueldad animal."
  },
  {
    id: 2,
    iconName: "truck",
    title: "Envíos Seguros",
    description: "Cobertura internacional exprés con empaque de lujo térmico para salvaguardar tus cosméticos."
  },
  {
    id: 3,
    iconName: "shield-check",
    title: "Pago Seguro",
    description: "Garantizamos encriptación SSL avanzada y pasarelas de pago certificadas de alta confianza."
  },
  {
    id: 4,
    iconName: "sparkles",
    title: "Productos Originales",
    description: "Autenticidad 100% garantizada de fábrica directa marcados con número de serie único."
  },
  {
    id: 5,
    iconName: "user-check",
    title: "Atención VIP",
    description: "Acceso instantáneo a consultores de belleza personalizados las 24 horas del día."
  }
];
