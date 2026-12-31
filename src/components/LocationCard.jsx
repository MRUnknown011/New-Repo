import { Link } from 'react-router-dom';
import { ArrowRight, Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import { getBranchWhatsAppUrl } from '../utils/whatsapp.js';
import { WhatsAppIcon } from './WhatsAppButton.jsx';

export default function LocationCard({ branch }) {
  const isPlaceholder = (text) => text && text.includes('[');

  return (
    <article className="location-card">
      <div className="location-card__media">
        <img
          src={branch.image}
          alt={branch.imageAlt}
          width="960"
          height="600"
          loading="lazy"
        />
        <span className="location-card__pill">
          <MapPin size={13} aria-hidden="true" />
          {branch.city}
        </span>
      </div>

      <div className="location-card__body">
        <h3 className="location-card__title">{branch.name}</h3>

        <ul className="location-info-list">
          <li className="location-info-item">
            <MapPin size={18} aria-hidden="true" />
            <div>
              <strong>Address:</strong>{' '}
              {isPlaceholder(branch.fullAddress) ? (
                <span className="placeholder-tag">{branch.fullAddress}</span>
              ) : (
                branch.fullAddress
              )}
            </div>
          </li>

          <li className="location-info-item">
            <Phone size={18} aria-hidden="true" />
            <div>
              <strong>Contact:</strong>{' '}
              {isPlaceholder(branch.phoneDisplay) ? (
                <span className="placeholder-tag">{branch.phoneDisplay}</span>
              ) : branch.telHref ? (
                <a href={branch.telHref} style={{ color: 'var(--accent-gold-light)' }}>
                  {branch.phoneDisplay}
                </a>
              ) : (
                branch.phoneDisplay
              )}
            </div>
          </li>

          <li className="location-info-item">
            <Clock size={18} aria-hidden="true" />
            <div>
              <strong>Hours:</strong>{' '}
              {isPlaceholder(branch.openingHoursDisplay) ? (
                <span className="placeholder-tag">{branch.openingHoursDisplay}</span>
              ) : (
                branch.openingHoursDisplay
              )}
            </div>
          </li>
        </ul>

        <div className="map-frame">
          {branch.mapsEmbedUrl ? (
            <iframe
              title={`Google Map for ${branch.name}`}
              src={branch.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          ) : (
            <div className="map-placeholder">
              <MapPin size={28} aria-hidden="true" />
              <div className="map-placeholder__title">Map Pin Pending Confirmation</div>
              <p className="map-placeholder__text">
                Add the verified {branch.city} street address and Google Maps embed URL in{' '}
                <code>src/config/siteConfig.js</code> to display the live branch map.
              </p>
            </div>
          )}
        </div>

        <div className="location-card__actions">
          {branch.mapsDirectionsUrl ? (
            <a
              href={branch.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
            >
              Get Directions
              <ExternalLink size={15} aria-hidden="true" />
            </a>
          ) : (
            <span
              className="btn btn-secondary btn-sm"
              aria-disabled="true"
              title="Add mapsDirectionsUrl in src/config/siteConfig.js"
              style={{ opacity: 0.72, cursor: 'default' }}
            >
              Directions Pending Address
            </span>
          )}

          <a
            href={getBranchWhatsAppUrl(branch)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp btn-sm"
          >
            <WhatsAppIcon className="inline-icon" />
            WhatsApp Us
          </a>

          <Link to={branch.route} className="btn btn-outline-gold btn-sm">
            Branch Page
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
