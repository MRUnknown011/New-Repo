import { siteConfig } from '../config/siteConfig.js';

/**
 * Rich, unique, location-specific content for both physical branches.
 * Avoid duplicate boilerplate — each branch speaks directly to its local visitors.
 */
export const locationsContent = {
  indapur: {
    ...siteConfig.branches.indapur,
    seoTitle: 'The Beans Talk Indapur | Café & Coffee Shop in Front of I College',
    seoDescription:
      'Visit The Beans Talk in front of I College, Indapur, Maharashtra. Enjoy freshly brewed coffee, cold beverages, burgers, sandwiches, snacks, and warm seating with friends.',
    h1: 'The Beans Talk – Indapur',
    heroEyebrow: 'In Front of I College • Indapur, Maharashtra',
    heroSummary:
      'Right across from I College in Indapur, our café welcomes students, friends, families, and local coffee lovers with rich espresso brews, cold classics, comforting bites, and a calm dark-wood interior designed for unhurried conversations.',
    landmarkNote: 'Conveniently situated directly in front of I College in Indapur.',
    highlights: [
      {
        title: 'Right Across from I College',
        description:
          'An easy meeting point between lectures, after college hours, or during relaxed evenings in Indapur.'
      },
      {
        title: 'Coffee & Cold Favourites',
        description:
          'From velvety cappuccinos and dark café mochas to chilled iced lattes and thick cold coffee crafted fresh.'
      },
      {
        title: 'Made for Friends & Groups',
        description:
          'Comfortable café seating with warm lighting and shareable plates like peri-peri fries, burgers, and grilled sandwiches.'
      }
    ],
    localStory: {
      heading: 'A Relaxed Coffee House Corner for Indapur',
      paragraphs: [
        'Finding a quiet, stylish café in Indapur where the coffee tastes as good as the seating feels can turn an ordinary afternoon into a favourite ritual. Located directly in front of I College, The Beans Talk – Indapur brings together rich espresso craft, indulgent chilled drinks, and freshly grilled café food under warm ambient lighting.',
        'Whether you are catching up with college friends over burgers and loaded fries, taking a solo break with a hot cappuccino, or stopping by for a weekend dessert, our Indapur branch focuses on honest flavours and welcoming hospitality.'
      ]
    },
    popularPicks: ['Classic Cappuccino', 'Iced Caramel Latte', 'Crispy Peri-Peri Burger', 'Warm Walnut Brownie'],
    galleryImages: [
      {
        src: '/images/location-indapur.webp',
        alt: 'Evening café ambience at The Beans Talk Indapur near I College',
        caption: 'Warm lighting and relaxed seating at the Indapur branch'
      },
      {
        src: '/images/hero-latte.webp',
        alt: 'Rosetta latte art poured in a dark ceramic cup at The Beans Talk Indapur',
        caption: 'Freshly poured signature latte art'
      },
      {
        src: '/images/food-burger.webp',
        alt: 'Artisan café burger served on a wooden board at The Beans Talk Indapur',
        caption: 'Toasted brioche burgers prepared to order'
      }
    ]
  },
  baramati: {
    ...siteConfig.branches.baramati,
    seoTitle: 'The Beans Talk Baramati | Coffee Shop & Cozy Café Lounge',
    seoDescription:
      'Discover The Beans Talk in Baramati, Maharashtra. Specialty coffee, cold beverages, artisan sandwiches, burgers, and desserts in a warm, welcoming café atmosphere.',
    h1: 'The Beans Talk – Baramati',
    heroEyebrow: 'Baramati, Maharashtra • Second Café Branch',
    heroSummary:
      'Our Baramati branch brings the signature warmth of The Beans Talk — espresso-rich coffee, refreshing iced blends, comforting café plates, and cozy ambient seating — to coffee lovers and friend groups across Baramati.',
    landmarkNote:
      'Exact street address and Google Maps pin for Baramati are pending confirmation in siteConfig.js.',
    highlights: [
      {
        title: 'Signature Espresso & Brews',
        description:
          'Balanced hot coffee classics alongside smooth iced lattes and creamy chocolate frappes brewed fresh for every guest.'
      },
      {
        title: 'Comforting Evening Plates',
        description:
          'Crispy snacks, toasted club sandwiches, brioche burgers, and rich desserts built for lingering catch-ups.'
      },
      {
        title: 'Warm Lounge Atmosphere',
        description:
          'Dark walnut finishes, soft amber lights, and intimate booths made for relaxed evenings in Baramati.'
      }
    ],
    localStory: {
      heading: 'Bringing Warm Café Culture to Baramati',
      paragraphs: [
        'Great conversations deserve a space that never feels rushed. The Beans Talk – Baramati extends our dark espresso aesthetic, attentive hospitality, and carefully curated café menu to guests looking for a refined yet approachable coffee spot in Baramati, Maharashtra.',
        'From mid-day cold coffees and grilled sandwiches to evening desserts shared with friends and family, every drink and plate is prepared fresh to order. Contact us directly on WhatsApp for the latest directions and table availability while our full Baramati street address and map pin are finalized.'
      ]
    },
    popularPicks: ['Dark Café Mocha', 'Signature Cold Coffee', 'Grilled Club Sandwich', 'Caramel Cheesecake'],
    galleryImages: [
      {
        src: '/images/location-baramati.webp',
        alt: 'Intimate booth seating representing The Beans Talk Baramati café atmosphere',
        caption: 'Cozy seating atmosphere designed for unhurried visits'
      },
      {
        src: '/images/cold-iced-latte.webp',
        alt: 'Iced caramel latte swirling with cold milk and espresso in Baramati',
        caption: 'Chilled iced caramel latte for warm Maharashtra afternoons'
      },
      {
        src: '/images/dessert-brownie.webp',
        alt: 'Warm fudge brownie topped with vanilla gelato and chocolate drizzle',
        caption: 'Rich chocolate fudge brownie served warm'
      }
    ]
  }
};
