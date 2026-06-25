import jollof from "@/assets/meal-jollof.jpg";
import friedrice from "@/assets/meal-friedrice.jpg";
import poundedyam from "@/assets/meal-poundedyam.jpg";
import peppersoup from "@/assets/meal-peppersoup.jpg";
import grilledchicken from "@/assets/meal-grilledchicken.jpg";
import amala from "@/assets/meal-amala.jpg";

export type MealCategory = "Rice Dishes" | "Soups" | "Swallows" | "Grills" | "Snacks" | "Drinks";

export interface MenuItem {
  name: string;
  description: string;
  price: number;
  image: string;
  category: MealCategory;
  tag?: string;
}

export const featured: MenuItem[] = [
  { name: "Smoky Jollof Rice", description: "Wood-fire jollof simmered in tomato-pepper broth, served with plantain.", price: 4500, image: jollof, category: "Rice Dishes", tag: "Bestseller" },
  { name: "Special Fried Rice", description: "Basmati tossed with prawns, chicken liver and crisp vegetables.", price: 5200, image: friedrice, category: "Rice Dishes" },
  { name: "Pounded Yam & Egusi", description: "Hand-pounded yam with melon-seed egusi, assorted meat & stockfish.", price: 6000, image: poundedyam, category: "Swallows", tag: "Chef's pick" },
  { name: "Catfish Pepper Soup", description: "Aromatic peppered broth with fresh catfish, utazi and uziza.", price: 5800, image: peppersoup, category: "Soups" },
  { name: "Suya Grilled Chicken", description: "Whole chicken rubbed with yaji spice, fire-grilled to a smoky char.", price: 7500, image: grilledchicken, category: "Grills", tag: "Hot" },
  { name: "Amala & Ewedu", description: "Silky yam-flour amala with ewedu, gbegiri and assorted stew.", price: 4800, image: amala, category: "Swallows" },
];

export const allMenu: MenuItem[] = [
  ...featured,
  { name: "Coconut Jollof", description: "Creamy coconut milk jollof with grilled prawns.", price: 5500, image: jollof, category: "Rice Dishes" },
  { name: "Ofada Rice & Ayamase", description: "Local ofada with the famous designer green pepper stew.", price: 5600, image: friedrice, category: "Rice Dishes" },
  { name: "Banga Soup", description: "Palm-fruit soup with assorted fish and beletientien.", price: 5400, image: peppersoup, category: "Soups" },
  { name: "Afang Soup", description: "Leafy afang and waterleaf cooked with periwinkle.", price: 5600, image: amala, category: "Soups" },
  { name: "Eba & Okra", description: "Garri swallow with rich okro soup.", price: 4200, image: poundedyam, category: "Swallows" },
  { name: "Suya Beef Skewers", description: "Char-grilled beef brushed with yaji and lime.", price: 3800, image: grilledchicken, category: "Grills" },
  { name: "Grilled Tilapia", description: "Whole tilapia marinated and grilled over open flame.", price: 8500, image: grilledchicken, category: "Grills", tag: "New" },
  { name: "Puff Puff (10pc)", description: "Golden dough balls dusted with cinnamon sugar.", price: 1500, image: friedrice, category: "Snacks" },
  { name: "Meat Pie", description: "Buttery pastry filled with seasoned beef and potatoes.", price: 1200, image: jollof, category: "Snacks" },
  { name: "Chapman", description: "House-mixed Nigerian classic with citrus and cucumber.", price: 1800, image: peppersoup, category: "Drinks" },
  { name: "Zobo Cooler", description: "Hibiscus brew with ginger, pineapple and clove.", price: 1500, image: amala, category: "Drinks" },
  { name: "Fresh Palm Wine", description: "Tapped daily and served chilled.", price: 2200, image: poundedyam, category: "Drinks" },
];

export const categories: ("All" | MealCategory)[] = [
  "All", "Rice Dishes", "Soups", "Swallows", "Grills", "Snacks", "Drinks",
];
