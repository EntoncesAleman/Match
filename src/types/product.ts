export type Category = "verano" | "invierno" | "fiestas" | "casual";

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: Category;
  price: number;
  compareAtPrice?: number;
  description: string;
  colors: string[];
  humanSizes: string[];
  dogSizes: string[];
  human: {
    emoji: string;
    gradient: string;
  };
  dog: {
    emoji: string;
    gradient: string;
  };
  badge?: string;
  isNew?: boolean;
  rating: number;
  reviews: number;
}
