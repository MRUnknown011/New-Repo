import { Link } from 'react-router-dom';
import { ArrowLeft, MapPin } from 'lucide-react';
import SEO from '../seo/SEO.jsx';

export default function NotFound() {
  return (
    <>
      <SEO
        title="Page Not Found | The Beans Talk"
        description="The page you are looking for could not be found. Return to The Beans Talk home page or explore our Indapur and Baramati café branches."
        path="/404"
        noindex
      />
      <section className="not-found">
        <div className="container">
          <div className="not-found__code">404</div>
          <h1>Looks Like This Table Is Empty</h1>
          <p className="section-subtitle" style={{ marginInline: 'auto', maxWidth: '500px' }}>
            We couldn&apos;t find the page you requested. Head back to our home page or jump
            straight to one of our two café locations.
          </p>
          <div className="not-found__actions">
            <Link to="/" className="btn btn-primary">
              <ArrowLeft size={17} aria-hidden="true" />
              Return Home
            </Link>
            <Link to="/menu" className="btn btn-outline-gold">
              View Menu
            </Link>
            <Link to="/locations" className="btn btn-secondary">
              <MapPin size={16} aria-hidden="true" />
              Our Locations
            </Link>
            <Link to="/contact" className="btn btn-secondary">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
