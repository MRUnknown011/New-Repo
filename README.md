# The Beans Talk — Multi-Location Café Website

Premium dark-espresso multi-page café website for **The Beans Talk** with dedicated routes and two Maharashtra branches:
- **Home:** `/` (Hero, highlights, atmosphere, featured menu preview, promotional banner, branch previews)
- **About Us:** `/about` (Café story, philosophy, ambience, stats, and interactive gallery)
- **Menu:** `/menu` (Filterable menu: Coffee, Tea, Beverages, Snacks, Fast Food, Desserts)
- **Reviews:** `/reviews` (SociableKIT-ready Customer Reviews + Write a Review moderation flow, zero fake reviews)
- **Our Locations:** `/locations` (Side-by-side Baramati & Indapur overview with maps, hours, and directions)
  - **Baramati Branch:** `/locations/baramati` (address & map placeholders ready to configure)
  - **Indapur Branch:** `/locations/indapur` (In front of I College, Indapur, Maharashtra)
- **Contact:** `/contact` (Branch contact cards, email placeholder, WhatsApp links, contact form, table request form)

Built with **React + Vite + JavaScript (ES6+)** with build-time **SSR prerendering** so every route ships complete semantic HTML, unique `<title>`, `<meta name="description">`, canonical URLs, Open Graph tags, Twitter Cards, and valid Schema.org JSON-LD right in the initial HTML. Includes `public/_redirects` for Netlify/Cloudflare Pages clean URLs (on Nginx, use `try_files $uri $uri/index.html /404.html;`).

## Quick Start

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Production build + SSR prerendering for SEO pages
npm run preview  # Preview the prerendered dist/ output locally
```

## Where to Edit Café Information

All central settings live in [src/config/siteConfig.js](src/config/siteConfig.js):

1. **Production Domain:** Update `siteUrl` and set `isDomainConfigured: true`. Also replace the domain in `public/sitemap.xml` and `public/robots.txt`.
2. **WhatsApp Number:** Replace `whatsappNumber: 'OWNER_PHONE_NUMBER'` with the owner's digits including country code (no `+` or spaces, e.g., `'919876543210'`). Individual branches can override `whatsappNumber`, or leave it blank to share the main number.
3. **Instagram URL:** Replace `instagramUrl` and set `isInstagramConfigured: true`.
4. **Indapur Branch Details:** Add verified `postalCode`, `phoneDisplay`, `telHref`, `openingHoursDisplay`, `openingHoursSpec`, and optional verified `geo` coordinates.
5. **Baramati Branch Details:** Replace `[BARAMATI_BRANCH_FULL_ADDRESS – TO BE ADDED]`, set `addressVerified: true`, and fill in `mapsDirectionsUrl`, `mapsEmbedUrl`, phone, and hours.
6. **Optional Google Analytics 4:** Set `gaMeasurementId` (e.g., `'G-XXXXXXXXXX'`). Leave blank to disable.
7. **Menu Items & Prices:** Edit [src/data/menuData.js](src/data/menuData.js). All initial prices are clearly marked placeholder values in INR (`₹`).
8. **Gallery & Photos:** Replace WebP images inside `public/images/` and update alt text/titles in [src/data/galleryData.js](src/data/galleryData.js).
9. **SociableKIT Reviews:** Create a free widget at https://www.sociablekit.com/, click **Embed on website**, and paste the official `embedClass`, `embedId`, and `scriptSrc` (or `iframeSrc`) plus optional `writeReviewUrl` into `siteConfig.sociableKit` in [src/config/siteConfig.js](src/config/siteConfig.js), then set `enabled: true`. Until configured, the site displays the honest empty state *"Be the first to share your experience!"* with zero fabricated reviews.

## Local SEO & Google Indexing Checklist

No website can guarantee #1 Google rankings — rankings depend on local competition, proximity, genuine customer reviews, and Google's systems. Follow these steps for the strongest possible foundation:

1. **Deploy over HTTPS** with clean rewrite rules so `/locations/indapur` and `/locations/baramati` serve their prerendered `index.html` files (and unknown URLs serve `404.html` with HTTP 404).
2. **Verify Your Domain in Google Search Console:** Add your domain property, verify via DNS TXT record, and inspect `/`, `/locations/indapur`, and `/locations/baramati`.
3. **Submit Your Sitemap:** Under *Indexing → Sitemaps*, submit `https://yourdomain.com/sitemap.xml`.
4. **Create / Claim Separate Google Business Profiles** for both **The Beans Talk – Indapur** and **The Beans Talk – Baramati**:
   - Link Indapur's profile directly to `https://yourdomain.com/locations/indapur`.
   - Link Baramati's profile directly to `https://yourdomain.com/locations/baramati`.
5. **Maintain NAP Consistency:** Keep each branch's **Name**, **Address**, and **Phone** identical across the website, Google Business Profile, Instagram, and local directories.
6. **Collect Genuine Customer Reviews:** Ask happy guests to leave honest reviews on the specific branch's Google Business Profile. Only add `aggregateRating` in `siteConfig.js` from genuine verified review data.
7. **Validate Structured Data:** Test each live URL with Google's Rich Results Test and Schema.org Validator.
