/**
 * Menu data for The Beans Talk.
 *
 * NOTE: All prices below are clearly marked editable placeholder prices in Indian Rupees (₹).
 * Replace product names, descriptions, and prices with your actual printed café menu.
 */

export const menuCategories = [
  'All',
  'Coffee',
  'Tea',
  'Beverages',
  'Snacks',
  'Fast Food',
  'Desserts'
];

export const menuItems = [
  // Coffee
  {
    id: 'classic-cappuccino',
    name: 'Classic Cappuccino',
    category: 'Coffee',
    price: 160,
    isPlaceholderPrice: true,
    badge: 'Bestseller',
    featured: true,
    image: '/images/coffee-cappuccino.webp',
    alt: 'Velvety classic cappuccino with tulip latte art in a dark ceramic cup',
    description: 'Balanced double espresso topped with silky steamed milk and microfoam art.'
  },
  {
    id: 'signature-latte',
    name: 'Signature Cafe Latte',
    category: 'Coffee',
    price: 170,
    isPlaceholderPrice: true,
    badge: '',
    featured: false,
    image: '/images/hero-latte.webp',
    alt: 'Creamy café latte with intricate rosetta art on a dark wooden table',
    description: 'Smooth roasted espresso folded gently into warm textured milk.'
  },
  {
    id: 'double-espresso',
    name: 'Velvet Double Espresso',
    category: 'Coffee',
    price: 120,
    isPlaceholderPrice: true,
    badge: '',
    featured: false,
    image: '/images/coffee-espresso.webp',
    alt: 'Double espresso shot pouring with rich golden crema',
    description: 'Intense, aromatic double extraction finished with thick golden-brown crema.'
  },
  {
    id: 'dark-cafe-mocha',
    name: 'Dark Café Mocha',
    category: 'Coffee',
    price: 190,
    isPlaceholderPrice: true,
    badge: 'Bestseller',
    featured: false,
    image: '/images/coffee-mocha.webp',
    alt: 'Hot dark café mocha dusted with cocoa powder beside dark chocolate',
    description: 'Rich espresso melted into dark cocoa with warm milk and a velvety finish.'
  },

  // Tea
  {
    id: 'spiced-masala-chai',
    name: 'House Masala Chai',
    category: 'Tea',
    price: 70,
    isPlaceholderPrice: true,
    badge: 'Bestseller',
    featured: false,
    image: '/images/location-indapur.webp',
    alt: 'Freshly brewed warm spiced tea served beside a French press at a sunny café table',
    description: 'Slow-simmered Assam tea infused with crushed cardamom, fresh ginger, and warm milk.'
  },
  {
    id: 'lemon-ginger-tea',
    name: 'Honey Lemon Ginger Tea',
    category: 'Tea',
    price: 90,
    isPlaceholderPrice: true,
    badge: '',
    featured: false,
    image: '/images/location-indapur.webp',
    alt: 'Comforting warm herbal tea service at a wooden café table',
    description: 'Soothing caffeine-free brew with zesty lemon, grated ginger, and golden honey.'
  },
  {
    id: 'iced-peach-tea',
    name: 'Chilled Peach Iced Tea',
    category: 'Tea',
    price: 140,
    isPlaceholderPrice: true,
    badge: '',
    featured: false,
    image: '/images/cold-iced-latte.webp',
    alt: 'Tall chilled café glass served over ice for warm afternoons',
    description: 'Crisp black tea shaken over ice with bright orchard peach notes and citrus.'
  },

  // Beverages
  {
    id: 'iced-caramel-latte',
    name: 'Iced Caramel Latte',
    category: 'Beverages',
    price: 200,
    isPlaceholderPrice: true,
    badge: 'Bestseller',
    featured: true,
    image: '/images/cold-iced-latte.webp',
    alt: 'Iced caramel latte swirling with milk and espresso in a ribbed glass',
    description: 'Chilled espresso poured over ice, cold milk, and house caramel drizzle.'
  },
  {
    id: 'signature-cold-coffee',
    name: 'Signature Cold Coffee',
    category: 'Beverages',
    price: 180,
    isPlaceholderPrice: true,
    badge: 'Bestseller',
    featured: false,
    image: '/images/cold-cold-brew.webp',
    alt: 'Thick chocolate cold coffee frappe topped with whipped cream',
    description: 'Creamy blended cold coffee finished with whipped cream and dark cocoa.'
  },
  {
    id: 'hazelnut-iced-mocha',
    name: 'Hazelnut Iced Mocha',
    category: 'Beverages',
    price: 210,
    isPlaceholderPrice: true,
    badge: '',
    featured: false,
    image: '/images/cold-cold-brew.webp',
    alt: 'Chilled hazelnut chocolate mocha topped with silky cream',
    description: 'Smooth roasted hazelnut, dark chocolate, chilled milk, and bold espresso.'
  },

  // Snacks
  {
    id: 'peri-peri-fries',
    name: 'Peri-Peri Seasoned Fries',
    category: 'Snacks',
    price: 150,
    isPlaceholderPrice: true,
    badge: 'Bestseller',
    featured: false,
    image: '/images/snack-fries.webp',
    alt: 'Crispy golden peri-peri French fries with creamy garlic dip',
    description: 'Crisp golden fries tossed in tangy peri-peri spice with creamy garlic aioli.'
  },
  {
    id: 'classic-herb-bruschetta',
    name: 'Classic Herb Bruschetta',
    category: 'Snacks',
    price: 170,
    isPlaceholderPrice: true,
    badge: '',
    featured: false,
    image: '/images/snack-bruschetta.webp',
    alt: 'Toasted artisan bruschetta topped with fresh herbs, tomatoes, and olives on a wooden board',
    description: 'Toasted artisan sourdough topped with vine tomatoes, olives, fresh herbs, and olive oil.'
  },

  // Fast Food
  {
    id: 'crispy-brioche-burger',
    name: 'Crispy Brioche Burger',
    category: 'Fast Food',
    price: 220,
    isPlaceholderPrice: true,
    badge: 'Bestseller',
    featured: true,
    image: '/images/food-burger.webp',
    alt: 'Gourmet café burger on toasted brioche bun with melted cheddar and fries',
    description: 'Crispy herb patty, aged cheddar, caramelized onions, and house sauce on brioche.'
  },
  {
    id: 'grilled-club-sandwich',
    name: 'Grilled Club Sandwich',
    category: 'Fast Food',
    price: 210,
    isPlaceholderPrice: true,
    badge: '',
    featured: false,
    image: '/images/food-sandwich.webp',
    alt: 'Toasted grilled club sandwich sliced diagonally with melted cheese',
    description: 'Toasted golden bread stacked with grilled veggies, melted cheese, and herb spread.'
  },

  // Desserts
  {
    id: 'warm-walnut-brownie',
    name: 'Warm Walnut Brownie',
    category: 'Desserts',
    price: 190,
    isPlaceholderPrice: true,
    badge: 'Bestseller',
    featured: true,
    image: '/images/dessert-brownie.webp',
    alt: 'Warm chocolate walnut brownie topped with vanilla gelato and chocolate sauce',
    description: 'Fudgy dark chocolate brownie served warm with vanilla gelato and hot ganache.'
  },
  {
    id: 'caramel-cheesecake',
    name: 'Golden Caramel Cheesecake',
    category: 'Desserts',
    price: 240,
    isPlaceholderPrice: true,
    badge: '',
    featured: false,
    image: '/images/dessert-cheesecake.webp',
    alt: 'Creamy slice of baked cheesecake drizzled with warm caramel sauce',
    description: 'Silky baked cheesecake finished with a glossy layer of salted caramel sauce.'
  }
];
