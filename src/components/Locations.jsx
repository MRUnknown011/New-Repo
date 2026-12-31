import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { siteConfig } from '../config/siteConfig.js';
import LocationCard from './LocationCard.jsx';

const orderedBranches = [siteConfig.branches.baramati, siteConfig.branches.indapur];

export function BranchesPreview() {
  return (
    <section className="section section--alt" aria-labelledby="branches-preview-heading">
      <div className="container">
        <div className="section-header section-header--center">
          <span className="eyebrow">Two Destinations</span>
          <h2 id="branches-preview-heading">One Brand. Two Cozy Branches.</h2>
          <p className="section-subtitle">
            Find the café closest to you — explore dedicated directions, timings, and contact
            details for both Baramati and Indapur.
          </p>
        </div>

        <div className="branch-preview-grid">
          {orderedBranches.map((branch) => (
            <article key={branch.id} className="branch-preview-card">
              <span className="eyebrow" style={{ marginBottom: 0 }}>
                <MapPin size={14} aria-hidden="true" />
                {branch.city}, {branch.state}
              </span>
              <h3>{branch.name}</h3>
              <p>
                {branch.addressVerified
                  ? branch.fullAddress
                  : 'Full Baramati street address and Google Maps pin will be updated here once confirmed.'}
              </p>
              <div style={{ marginTop: '0.4rem' }}>
                <Link to={branch.route} className="btn btn-outline-gold btn-sm">
                  Explore {branch.shortName} Branch
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-4">
          <Link to="/locations" className="btn btn-secondary">
            Compare Both Locations &amp; Maps
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function Locations({ showHeading = true }) {
  return (
    <section className="section" aria-label="The Beans Talk café locations">
      <div className="container">
        {showHeading && (
          <div className="section-header section-header--center">
            <span className="eyebrow">Visit Us</span>
            <h2>Our Café Locations</h2>
            <p className="section-subtitle">
              The Beans Talk operates two physical café branches in Maharashtra. Pick the location
              closest to you for directions, hours, and instant WhatsApp contact.
            </p>
          </div>
        )}

        <div className="locations-grid">
          {orderedBranches.map((branch) => (
            <LocationCard key={branch.id} branch={branch} />
          ))}
        </div>
      </div>
    </section>
  );
}
