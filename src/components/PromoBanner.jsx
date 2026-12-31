import { Link } from 'react-router-dom';
import { ArrowRight, Coffee, Sparkles } from 'lucide-react';

export default function PromoBanner() {
  return (
    <section className="section" aria-labelledby="promo-banner-heading">
      <div className="container">
        <div className="promo-banner">
          <div className="promo-banner__body">
            <span className="eyebrow" style={{ marginBottom: '0.6rem' }}>
              <Sparkles size={14} aria-hidden="true" />
              Warm Evenings at The Beans Talk
            </span>
            <h2 id="promo-banner-heading">
              Fresh Brews, Cozy Corners &amp; <span className="accent-italic">Comfort Bites</span>
            </h2>
            <p className="promo-banner__text">
              Whether you are stopping by for a quick cappuccino between lectures or lingering over
              cold coffee, burgers, and desserts with friends, both our Baramati and Indapur
              branches are crafted to feel welcoming every day.
            </p>
            <div className="promo-banner__actions">
              <Link to="/menu" className="btn btn-primary">
                <Coffee size={17} aria-hidden="true" />
                Explore Full Menu
              </Link>
              <Link to="/contact" className="btn btn-outline-gold">
                Reserve or Contact Us
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="promo-banner__media">
            <img
              src="/images/dessert-cheesecake.webp"
              alt="Slice of golden caramel cheesecake drizzled with chocolate shavings at The Beans Talk"
              width="900"
              height="675"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
