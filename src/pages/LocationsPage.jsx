import { Link } from 'react-router-dom';
import { ArrowRight, Compass, PhoneCall } from 'lucide-react';
import SEO from '../seo/SEO.jsx';
import { buildLocationsIndexSchema } from '../seo/structuredData.js';
import PageHero from '../components/PageHero.jsx';
import Locations from '../components/Locations.jsx';

export default function LocationsPage() {
  return (
    <>
      <SEO
        title="Our Locations | Baramati & Indapur Branches – The Beans Talk"
        description="Find The Beans Talk café branches in Baramati and Indapur (in front of I College), Maharashtra. Get Google Maps directions, opening hours, contact details, and WhatsApp links."
        path="/locations"
        image="/images/location-baramati.webp"
        structuredData={buildLocationsIndexSchema()}
      />

      <PageHero
        eyebrow="Visit Us in Maharashtra"
        title="Our Locations"
        subtitle="The Beans Talk serves guests at two physical café branches — Baramati and Indapur. Choose the location nearest to you for directions, hours, and instant WhatsApp support."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Our Locations' }
        ]}
      />

      <Locations showHeading={false} />

      <section className="section section--alt" aria-labelledby="branch-guide-heading">
        <div className="container">
          <div className="section-header section-header--center">
            <span className="eyebrow">Plan Your Visit</span>
            <h2 id="branch-guide-heading">Choose the Branch Closest to You</h2>
            <p className="section-subtitle">
              Each branch maintains its own dedicated page with tailored directions, photos, and
              branch contact details.
            </p>
          </div>

          <div className="branch-preview-grid">
            <article className="branch-preview-card">
              <span className="eyebrow" style={{ marginBottom: 0 }}>
                <Compass size={14} aria-hidden="true" />
                Baramati, Maharashtra
              </span>
              <h3>The Beans Talk – Baramati</h3>
              <p>
                Explore our Baramati branch details, contact setup, and WhatsApp enquiry link.
                Exact street address and live map pin will appear once confirmed.
              </p>
              <div style={{ marginTop: '0.4rem' }}>
                <Link to="/locations/baramati" className="btn btn-outline-gold btn-sm">
                  Open Baramati Page
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </article>

            <article className="branch-preview-card">
              <span className="eyebrow" style={{ marginBottom: 0 }}>
                <Compass size={14} aria-hidden="true" />
                Indapur, Maharashtra
              </span>
              <h3>The Beans Talk – Indapur</h3>
              <p>
                Conveniently located directly in front of I College, Indapur — ideal for college
                friends, relaxed coffee breaks, and evening snacks.
              </p>
              <div style={{ marginTop: '0.4rem' }}>
                <Link to="/locations/indapur" className="btn btn-outline-gold btn-sm">
                  Open Indapur Page
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>

          <div className="text-center mt-4">
            <Link to="/contact" className="btn btn-primary">
              <PhoneCall size={17} aria-hidden="true" />
              Contact or Reserve a Table
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
