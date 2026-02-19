export type Category = 'Food' | 'Drink' | 'Dessert';

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: Category;
  imageUrl: string;
  description?: string;
}

export interface CartItem extends MenuItem {
  quantity: number;
}
