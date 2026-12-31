import { siteConfig } from '../config/siteConfig.js';

/**
 * Generates clean, valid Schema.org JSON-LD for a physical branch.
 * Strictly omits unverified ratings, coordinates, PIN codes, phone numbers, and opening hours.
 */
export function buildBranchSchema(branch) {
  const canonicalUrl = `${siteConfig.siteUrl}${branch.route}`;
  const hasRealPhone =
    branch.phoneDisplay &&
    !branch.phoneDisplay.includes('[') &&
    !branch.phoneDisplay.includes('TO BE ADDED');

  const schema = {
    '@context': 'https://schema.org',
    '@type': ['CafeOrCoffeeShop', 'Restaurant', 'LocalBusiness'],
    '@id': `${canonicalUrl}#business`,
    name: branch.name,
    description: `${branch.name} — coffee, cold beverages, snacks, burgers, sandwiches, and desserts in ${branch.city}, ${branch.state}.`,
    url: canonicalUrl,
    image: `${siteConfig.siteUrl}${branch.image}`,
    servesCuisine: ['Coffee', 'Cafe', 'Fast Casual', 'Desserts', 'Beverages'],
    parentOrganization: {
      '@type': 'Organization',
      name: siteConfig.brandName,
      url: siteConfig.siteUrl
    }
  };

  // Only emit PostalAddress when street address is verified.
  if (branch.addressVerified) {
    const address = {
      '@type': 'PostalAddress',
      streetAddress: branch.streetAddress,
      addressLocality: branch.city,
      addressRegion: branch.state,
      addressCountry: branch.country
    };
    if (branch.postalCode) {
      address.postalCode = branch.postalCode;
    }
    schema.address = address;
  }

  if (hasRealPhone) {
    schema.telephone = branch.phoneDisplay;
  }

  if (branch.mapsDirectionsUrl) {
    schema.hasMap = branch.mapsDirectionsUrl;
  }

  if (
    branch.geo &&
    typeof branch.geo.latitude === 'number' &&
    typeof branch.geo.longitude === 'number'
  ) {
    schema.geo = {
      '@type': 'GeoCoordinates',
      latitude: branch.geo.latitude,
      longitude: branch.geo.longitude
    };
  }

  if (Array.isArray(branch.openingHoursSpec) && branch.openingHoursSpec.length > 0) {
    schema.openingHoursSpecification = branch.openingHoursSpec.map((spec) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: spec.dayOfWeek,
      opens: spec.opens,
      closes: spec.closes
    }));
  }

  // Only include AggregateRating when genuine verified review data exists.
  if (
    branch.aggregateRating &&
    branch.aggregateRating.ratingValue &&
    branch.aggregateRating.reviewCount
  ) {
    schema.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: branch.aggregateRating.ratingValue,
      reviewCount: branch.aggregateRating.reviewCount
    };
  }

  return schema;
}

/**
 * Generates Organization + both branches summary JSON-LD for the Home page.
 */
export function buildHomeSchema() {
  const sameAs = [];
  if (siteConfig.isInstagramConfigured && siteConfig.instagramUrl) {
    sameAs.push(siteConfig.instagramUrl);
  }

  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${siteConfig.siteUrl}/#organization`,
    name: siteConfig.brandName,
    url: siteConfig.siteUrl,
    logo: `${siteConfig.siteUrl}/favicon.svg`,
    description: siteConfig.description,
    department: [
      buildBranchSchema(siteConfig.branches.indapur),
      buildBranchSchema(siteConfig.branches.baramati)
    ]
  };

  if (sameAs.length > 0) {
    orgSchema.sameAs = sameAs;
  }

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.brandName,
    url: siteConfig.siteUrl
  };

  return [orgSchema, websiteSchema];
}

/**
 * BreadcrumbList schema for subpages and branch pages.
 */
export function buildBreadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${siteConfig.siteUrl}${item.path}`
    }))
  };
}

/**
 * Generates AboutPage + BreadcrumbList schema for /about.
 */
export function buildAboutSchema() {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: `About ${siteConfig.brandName}`,
      description: `Our café story, ambience, and commitment to quality coffee and warm hospitality across Indapur and Baramati, Maharashtra.`,
      url: `${siteConfig.siteUrl}/about`,
      mainEntity: {
        '@type': 'Organization',
        name: siteConfig.brandName,
        url: siteConfig.siteUrl
      }
    },
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'About Us', path: '/about' }
    ])
  ];
}

/**
 * Generates Menu + BreadcrumbList schema for /menu.
 */
export function buildMenuSchema(categories, items) {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Menu',
      name: `${siteConfig.brandName} Menu`,
      url: `${siteConfig.siteUrl}/menu`,
      description:
        'Coffee, tea, cold beverages, snacks, fast food burgers and sandwiches, and desserts served at The Beans Talk in Indapur and Baramati.',
      hasMenuSection: categories
        .filter((cat) => cat !== 'All')
        .map((cat) => ({
          '@type': 'MenuSection',
          name: cat,
          hasMenuItem: items
            .filter((item) => item.category === cat)
            .map((item) => ({
              '@type': 'MenuItem',
              name: item.name,
              description: item.description,
              offers: {
                '@type': 'Offer',
                price: String(item.price),
                priceCurrency: 'INR'
              }
            }))
        }))
    },
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Menu', path: '/menu' }
    ])
  ];
}

/**
 * Generates LocalBusiness list schema + BreadcrumbList for /locations.
 */
export function buildLocationsIndexSchema() {
  return [
    buildBranchSchema(siteConfig.branches.baramati),
    buildBranchSchema(siteConfig.branches.indapur),
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Our Locations', path: '/locations' }
    ])
  ];
}

/**
 * Generates ContactPage + LocalBusiness branches + BreadcrumbList for /contact.
 */
export function buildContactSchema() {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: `Contact ${siteConfig.brandName}`,
      description:
        'Contact details, WhatsApp numbers, opening hours, and enquiry form for The Beans Talk branches in Baramati and Indapur, Maharashtra.',
      url: `${siteConfig.siteUrl}/contact`
    },
    buildBranchSchema(siteConfig.branches.baramati),
    buildBranchSchema(siteConfig.branches.indapur),
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' }
    ])
  ];
}

/**
 * Generates WebPage + BreadcrumbList schema for /reviews.
 * Deliberately omits Review and AggregateRating until genuine verified review data exists.
 */
export function buildReviewsSchema() {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: `Customer Reviews | ${siteConfig.brandName}`,
      description:
        'Read genuine customer reviews and share your experience with The Beans Talk café in Baramati and Indapur, Maharashtra.',
      url: `${siteConfig.siteUrl}/reviews`,
      about: {
        '@type': 'Organization',
        name: siteConfig.brandName,
        url: siteConfig.siteUrl
      }
    },
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Reviews', path: '/reviews' }
    ])
  ];
}
