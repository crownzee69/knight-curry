// Category metadata configuration
// This defines display information for categories, while actual items come from menuDetails.ts

export interface CategoryMetadata {
  id: string;
  name: string;
  shortName: string;
  icon: string;
  displayOrder: number; // For controlling the order categories appear
}

export const categoryMetadata: CategoryMetadata[] = [
  {
    id: 'platters',
    name: 'Platters',
    shortName: 'Platters',
    icon: '/assets/categor/1.webp',
    displayOrder: 1,
  },
  {
    id: 'appetizers',
    name: 'Appetizers',
    shortName: 'Appetizers',
    icon: '/assets/categor/2.webp',
    displayOrder: 2,
  },
  {
    id: 'street-food',
    name: 'Street Food',
    shortName: 'Street Food',
    icon: '/assets/categor/3.webp',
    displayOrder: 3,
  },
  {
    id: 'biryani-rice-specials',
    name: 'Biryani & Rice Specials',
    shortName: 'Biryani & Rice',
    icon: '/assets/categor/4.webp',
    displayOrder: 4,
  },
  {
    id: 'curries-veg',
    name: 'Vegetarian Curries( 16 oz box)',
    shortName: 'Veg Curries',
    icon: '/assets/categor/5.webp',
    displayOrder: 5,
  },
  {
    id: 'curries-non-veg',
    name: 'Non Vegetarian Curries(16 oz box)',
    shortName: 'Non-Veg Curries',
    icon: '/assets/categor/6.webp',
    displayOrder: 6,
  },
  {
    id: 'sandwiches-burgers-pizzas',
    name: 'Sandwiches-Burgers-Pizzas',
    shortName: 'Sandwiches & Burgers',
    icon: '/assets/categor/7.webp',
    displayOrder: 7,
  },
  {
    id: 'south-indian-breads',
    name: 'South indian/ Breads',
    shortName: 'South Indian / Breads',
    icon: '/assets/categor/8.webp',
    displayOrder: 8,
  },
  {
    id: 'desserts-drinks',
    name: 'Desserts/Drinks',
    shortName: 'Desserts & Drinks',
    icon: '/assets/categor/9.webp',
    displayOrder: 9,
  },
];

// Helper function to get category metadata by ID
export function getCategoryMetadata(categoryId: string): CategoryMetadata | undefined {
  return categoryMetadata.find((cat) => cat.id === categoryId);
}

// Helper function to get all categories sorted by display order
export function getCategoriesSorted(): CategoryMetadata[] {
  return [...categoryMetadata].sort((a, b) => a.displayOrder - b.displayOrder);
}

export const categorySeoMetadata: Record<string, { title: string; description: string }> = {
  platters: {
    title: 'Indian Food Platters Near UCF — From $11.99',
    description:
      'Cheap eats near UCF — halal Indian platters from $11.99. Big shareable comfort food perfect for group dinners near UCF. Knights Curry Express on University Blvd, Orlando.',
  },
  appetizers: {
    title: 'Spicy Indian Appetizers Near UCF',
    description:
      'Craving spicy food near UCF? Try chicken 65, chilli paneer and masala fries at Knights Curry Express in Orlando. Halal, bold flavours, affordable.',
  },
  'street-food': {
    title: 'Indian Street Food Near UCF',
    description:
      'Bold Indian street food near UCF in Orlando. Explore chaat, rolls and snacks at Knights Curry Express.',
  },
  'biryani-rice-specials': {
    title: 'Chicken & Veg Biryani in Orlando Near UCF',
    description:
      'Order chicken biryani or veg biryani near UCF in Orlando. Fresh, halal, made to order — available late night at Knights Curry Express on University Blvd.',
  },
  'curries-veg': {
    title: 'Vegetarian & Vegan Food Near UCF',
    description:
      'Vegetarian and vegan food near UCF — dal, chole, paneer curries and more at Knights Curry Express in Orlando. Halal, affordable, 16 oz portions.',
  },
  'curries-non-veg': {
    title: 'Non-Veg Curries Near UCF',
    description:
      'Halal non-vegetarian curries in a 16 oz box near UCF in Orlando. Order at Knights Curry Express.',
  },
  'sandwiches-burgers-pizzas': {
    title: 'Indian-Style Sandwiches, Burgers & Pizzas Near UCF',
    description:
      'Fusion sandwiches, burgers and pizzas with Indian flavors near UCF. Order at Knights Curry Express in Orlando.',
  },
  'south-indian-breads': {
    title: 'South Indian Food & Breads Near UCF',
    description:
      'Dosas, idlis, naan and South Indian breads near UCF in Orlando at Knights Curry Express.',
  },
  'desserts-drinks': {
    title: 'Indian Desserts & Drinks in Orlando',
    description:
      'Finish your meal with Indian desserts and drinks at Knights Curry Express near UCF in Orlando.',
  },
};

export const legacyCategoryRedirects: Record<string, string> = {
  'signature-partition-platters': 'platters',
  biryani: 'biryani-rice-specials',
  'snacks-sides': 'appetizers',
  'street-classics': 'street-food',
};
