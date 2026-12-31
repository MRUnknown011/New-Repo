/**
 * Central site configuration for The Beans Talk.
 *
 * Replace every clearly marked placeholder before deploying to production.
 * Do not leave placeholder phone numbers, domains, or addresses in live SEO markup.
 */

export const siteConfig = {
  brandName: 'The Beans Talk',
  shortTagline: 'Good Coffee. Better Vibes.',
  description:
    'The Beans Talk is a warm, inviting café brand with two branches in Indapur and Baramati, Maharashtra — serving freshly brewed coffee, cold beverages, artisan snacks, burgers, sandwiches, and desserts.',

  // Replace with your live HTTPS domain (no trailing slash).
  siteUrl: 'https://www.thebeanstalkcafe-example.com',
  isDomainConfigured: false,

  // Default WhatsApp number (country code + number, NO "+" or spaces, e.g. "919876543210").
  whatsappNumber: "917498149293",
  defaultWhatsAppMessage:
    'Hello! I visited The Beans Talk website and would like to know more about your café.',

  // Contact email placeholder — replace with an official inbox or remove if unused.
  emailPlaceholder: 'gauravmhetre@gmail.com',
  emailHref: '', // Add e.g. 'mailto:hello@yourdomain.com' once verified

  // Social links — replace with official café profiles.
  instagramHandle: '@the_beans.talk',
  instagramUrl: 'https://www.instagram.com/the_beans.talk?gwpx=eWE3OTd2NmxlMzd2',
  isInstagramConfigured: true,

  // Optional Google Analytics 4 Measurement ID (e.g. "G-XXXXXXXXXX"). Leave blank to disable.
  gaMeasurementId: '',

  /**
   * Official SociableKIT Reviews integration (free plan compatible).
   * Paste ONLY official values copied from your SociableKIT dashboard ("Embed on website").
   * Never invent widget IDs, script URLs, or fake customer reviews.
   */
  sociableKit: {
    // Set to true once you paste a real SociableKIT embed class + script OR iframe URL below.
    enabled: false,
    // Branch or source label displayed beneath the heading, e.g. 'Baramati' or 'Indapur' (optional).
    sourceLabel: '',
    // Option A — Standard SociableKIT JS embed:
    //   embedClass: e.g. 'sk-ww-google-reviews' (copied from the official <div class="...">)
    //   embedId: e.g. your official numeric data-embed-id
    //   scriptSrc: e.g. the official https://widgets.sociablekit.com/.../widget.js URL
    embedClass: '',
    embedId: '',
    scriptSrc: '',
    // Option B — Official SociableKIT iframe embed URL (leave blank if using Option A).
    iframeSrc: '',
    // Optional official "Write a Review" URL (e.g. Google Business Profile review link or
    // SociableKIT custom review collector link).
    writeReviewUrl: ''
  },

  // Editable About Us highlights / stats (keep honest — update with real figures).
  stats: [
    { value: '2', label: 'Branches in Maharashtra' },
    { value: '6', label: 'Curated Menu Categories' },
    { value: '20+', label: 'Crafted Drinks & Bites' },
    { value: '100%', label: 'Freshly Prepared to Order' }
  ],

  // Branch configurations — update placeholders with verified real-world details.
  branches: {
    indapur: {
      id: 'indapur',
      slug: 'indapur',
      route: '/locations/indapur',
      name: 'The Beans Talk – Indapur',
      shortName: 'Indapur',
      areaLabel: 'In front of I College',
      city: 'Indapur',
      state: 'Maharashtra',
      country: 'IN',
      streetAddress: 'In front of I College, Indapur, Maharashtra',
      fullAddress: 'In front of I College, Indapur, Maharashtra',
      addressVerified: true,
      postalCode: '413106', // Add verified 6-digit PIN code, e.g. '413106'
      phoneDisplay: '917498149293',
      telHref: '', // Add e.g. 'tel:+919876543210' once confirmed
      whatsappNumber: '', // Leave blank to use siteConfig.whatsappNumber
      openingHoursDisplay: '[OPENING_HOURS – ]',
      // Optional Schema.org OpeningHoursSpecification array — add only verified hours!
      // Example: [{ dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'], opens: '10:00', closes: '22:30' }]
      openingHoursSpec: [],
      // Add verified latitude/longitude only when confirmed on Google Maps.
      geo: null,
      // Example: { latitude: 18.1135, longitude: 75.0258 }
      // Optional verified Google Business Profile rating — NEVER fabricate!
      aggregateRating: null,
      // Example: { ratingValue: 4.6, reviewCount: 120 }
      mapsDirectionsUrl:
        'https://www.google.com/maps/place/428J%2B256+The+Beans+talk+coffee+shop,+Solapur+Rd,+Indapur,+Maharashtra+413106/data=!4m2!3m1!1s0x3bc4790034429eff:0x88986bae2741053f!18m1!1e1?entry=gps&coh=192189&g_ep=CAESBzI2LjUwLjEYACDXggMqYyw5NDIwNzM5NCwxMDA4NDgxMDIsMTAwODI1MDI1LDEwMDgyNzk3NSwxMDA4MzgzNTksMTIxODE2NDYxLDEwMDg1MDM2NiwxMDA4NDU5MzgsMTAwODQ3NDQ1LDEwMDg0Nzg1OUICSU4%3D&skid=369d6083-6e6c-4bee-a87d-0e108004c2c7&g_st=aw',
      mapsEmbedUrl:
        'https://www.google.com/maps/place/428J%2B256+The+Beans+talk+coffee+shop,+Solapur+Rd,+Indapur,+Maharashtra+413106/data=!4m2!3m1!1s0x3bc4790034429eff:0x88986bae2741053f!18m1!1e1?entry=gps&coh=192189&g_ep=CAESBzI2LjUwLjEYACDXggMqYyw5NDIwNzM5NCwxMDA4NDgxMDIsMTAwODI1MDI1LDEwMDgyNzk3NSwxMDA4MzgzNTksMTIxODE2NDYxLDEwMDg1MDM2NiwxMDA4NDU5MzgsMTAwODQ3NDQ1LDEwMDg0Nzg1OUICSU4%3D&skid=369d6083-6e6c-4bee-a87d-0e108004c2c7&g_st=aw',
      image: '/images/location-indapur.webp',
      imageAlt: 'Warm evening café ambience at The Beans Talk Indapur branch'
    },
    baramati: {
      id: 'baramati',
      slug: 'baramati',
      route: '/locations/baramati',
      name: 'The Beans Talk – Baramati',
      shortName: 'Baramati',
      areaLabel: 'Baramati Branch',
      city: 'Baramati',
      state: 'Maharashtra',
      country: 'IN',
      streetAddress: 'Baramati MIDC Suryangari Len.4',
      fullAddress: 'Baramati MIDC Suryangari Len.4, Baramati, Maharashtra',
      addressVerified: true,
      postalCode: '413102', // Add verified 6-digit PIN code once confirmed
      phoneDisplay: '917498149293',
      telHref: '', // Add e.g. 'tel:+919876543210' once confirmed
      whatsappNumber: '', // Leave blank to use siteConfig.whatsappNumber
      openingHoursDisplay: '[OPENING_HOURS – TO BE ADDED]',
      openingHoursSpec: [],
      geo: null,
      aggregateRating: null,
      // Replace with exact Google Maps place/directions URL once Baramati address is confirmed.
      mapsDirectionsUrl: 'https://www.google.com/maps/place/5JG4%2B4M5+Walayankit+apartment,+Mandai+Rd,+Suryanagari,+Maharashtra+Industrial+Development+Corporation+Area,+Baramati,+Maharashtra+413133/data=!4m6!3m5!1s0x3bc39f00056717df:0xea05e10980236099!7e2!8m2!3d18.1752638!4d74.60677299999999!18m1!1e1?entry=gps&coh=192189&g_ep=CAESBzI2LjUwLjEYACDXggMqYyw5NDIwNzM5NCwxMDA4NDgxMDIsMTAwODI1MDI1LDEwMDgyNzk3NSwxMDA4MzgzNTksMTIxODE2NDYxLDEwMDg1MDM2NiwxMDA4NDU5MzgsMTAwODQ3NDQ1LDEwMDg0Nzg1OUICSU4%3D&skid=f6ecc9ea-633f-45ca-973f-fed835a27e6e&g_st=aw',
      mapsEmbedUrl: '',
      image: '/images/location-baramati.webp',
      imageAlt: 'Cozy lounge seating atmosphere representing The Beans Talk Baramati branch'
    }
  }
};

export const branchList = [siteConfig.branches.indapur, siteConfig.branches.baramati];
