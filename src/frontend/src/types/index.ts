export type ProductCategory =
  | "mops"
  | "soft-toys"
  | "wall-hangings"
  | "quilts"
  | "tents";

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  description: string;
  emoji: string;
  image?: string;
  tags: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}
