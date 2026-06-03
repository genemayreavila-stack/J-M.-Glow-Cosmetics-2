export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  category: "bases" | "labiales" | "sombras" | "rubores" | "iluminadores" | "kits";
  rating: number;
  img: string;
  volumeOrWeight: string;
  features: string[];
  ingredients: string;
  isBestSeller?: boolean;
}

export interface Testimonial {
  id: number;
  stars: number;
  comment: string;
  author: string;
  date: string;
}

export interface Benefit {
  id: number;
  iconName: "award" | "truck" | "shield-check" | "sparkles" | "user-check";
  title: string;
  description: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
