import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import SEO from '../seo/SEO.jsx';
import { buildMenuSchema } from '../seo/structuredData.js';
import { menuCategories, menuItems } from '../data/menuData.js';
import PageHero from '../components/PageHero.jsx';
import Menu from '../components/Menu.jsx';

export default function MenuPage() {
  return (
    <>
      <SEO
        title="Café Menu | Coffee, Tea, Snacks, Fast Food & Desserts – The Beans Talk"
        description="Browse The Beans Talk café menu for Baramati and Indapur: handcrafted coffee, masala chai & iced tea, cold beverages, crispy snacks, brioche burgers, grilled sandwiches, and warm desserts."
        path="/menu"
        image="/images/coffee-cappuccino.webp"
        structuredData={buildMenuSchema(menuCategories, menuItems)}
      />

      <PageHero
        eyebrow="Freshly Prepared Daily"
        title="Our Café Menu"
        subtitle="From rich espresso pours and spiced teas to cold beverages, crisp snacks, fast food favourites, and indulgent desserts — served warm at both Baramati and Indapur."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Menu' }
        ]}
      />

      <Menu showHeading={false} />

      <section className="section">
        <div className="container">
          <div className="cross-branch-banner">
            <div>
              <span className="eyebrow" style={{ marginBottom: '0.45rem' }}>
                Ready to Order?
              </span>
              <h2>Enjoy Your Favourites at Either Branch</h2>
              <p className="mt-2">
                Visit us in Baramati or Indapur (in front of I College), or send a quick table
                request over WhatsApp.
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <Link to="/locations" className="btn btn-primary">
                <MapPin size={17} aria-hidden="true" />
                Find Our Locations
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                Reserve / Contact
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
