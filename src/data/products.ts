export type ProductCategory = 'Fruits' | 'Vegetables' | 'Bread' | 'Meat';

export type Product = {
  id: number;
  name: string;
  category: ProductCategory;
  image: string;
  price: number;
  description: string;
  rating?: number;
  weight?: string;
};

export const products: Product[] = [
  { id: 1, name: 'Grapes', category: 'Fruits', image: '/assets/fruite-item-5.jpg', price: 4.99, description: 'Fresh organic grapes with a sweet bite for daily meals.', rating: 5, weight: '1 kg' },
  { id: 2, name: 'Raspberries', category: 'Fruits', image: '/assets/fruite-item-2.jpg', price: 4.99, description: 'Bright raspberries selected for flavor, color, and freshness.', rating: 4, weight: '500 g' },
  { id: 3, name: 'Apricots', category: 'Fruits', image: '/assets/fruite-item-4.jpg', price: 4.99, description: 'Juicy apricots from seasonal organic farms.', rating: 4, weight: '1 kg' },
  { id: 4, name: 'Banana', category: 'Fruits', image: '/assets/fruite-item-3.jpg', price: 4.99, description: 'Naturally sweet bananas for smoothies, desserts, or breakfast.', rating: 5, weight: '1 bunch' },
  { id: 5, name: 'Oranges', category: 'Fruits', image: '/assets/fruite-item-1.jpg', price: 4.99, description: 'Citrus oranges packed with fresh juice and clean flavor.', rating: 5, weight: '1 kg' },
  { id: 6, name: 'Apple', category: 'Fruits', image: '/assets/fruite-item-6.jpg', price: 4.99, description: 'Crisp apples with balanced sweetness for every day.', rating: 4, weight: '1 kg' },
  { id: 7, name: 'Tomato', category: 'Vegetables', image: '/assets/vegetable-item-1.jpg', price: 7.99, description: 'Vine tomatoes with full color and rich flavor.', rating: 4, weight: '1 kg' },
  { id: 8, name: 'Parsley', category: 'Vegetables', image: '/assets/vegetable-item-2.jpg', price: 7.99, description: 'Aromatic parsley for salads, sauces, and fresh garnish.', rating: 5, weight: '1 bunch' },
  { id: 9, name: 'Bell Pepper', category: 'Vegetables', image: '/assets/vegetable-item-3.png', price: 7.99, description: 'Colorful bell peppers with a crisp texture.', rating: 5, weight: '1 kg' },
  { id: 10, name: 'Potatoes', category: 'Vegetables', image: '/assets/vegetable-item-4.jpg', price: 7.99, description: 'Versatile potatoes for roasting, boiling, and comfort dishes.', rating: 4, weight: '2 kg' },
  { id: 11, name: 'Broccoli', category: 'Vegetables', image: '/assets/vegetable-item-5.jpg', price: 7.99, description: 'Fresh green broccoli with firm florets.', rating: 5, weight: '1 head' },
  { id: 12, name: 'Carrot', category: 'Vegetables', image: '/assets/vegetable-item-6.jpg', price: 7.99, description: 'Crunchy carrots with natural sweetness.', rating: 4, weight: '1 kg' },
];

export const featuredProducts = products.slice(0, 8);
export const vegetableProducts = products.filter((product) => product.category === 'Vegetables');
export const bestSellerProducts = products.slice(0, 6);
