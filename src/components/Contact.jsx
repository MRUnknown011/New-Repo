import { Clock, ExternalLink, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { siteConfig } from '../config/siteConfig.js';
import { getBranchWhatsAppUrl, getGeneralWhatsAppUrl } from '../utils/whatsapp.js';
import { WhatsAppIcon } from './WhatsAppButton.jsx';

export default function Contact({ showHeading = true }) {
  const isPlaceholder = (value) => value && value.includes('[');
  const orderedBranches = [siteConfig.branches.baramati, siteConfig.branches.indapur];

  return (
    <section className="section" aria-label="Contact details for both branches">
      <div className="container">
        {showHeading && (
          <div className="section-header section-header--center">
            <span className="eyebrow">Get in Touch</span>
            <h2>Contact Both Branches</h2>
            <p className="section-subtitle">
              Reach out directly for directions, group seating, menu questions, or table
              availability in Baramati or Indapur.
            </p>
          </div>
        )}

        <div className="contact-grid">
          {orderedBranches.map((branch) => (
            <article key={branch.id} className="contact-card">
              <div className="contact-card__icon" aria-hidden="true">
                <MapPin size={22} />
              </div>
              <h3>{branch.name}</h3>
              <div className="contact-card__list">
                <p>
                  <strong>Address:</strong>{' '}
                  {isPlaceholder(branch.fullAddress) ? (
                    <span className="placeholder-tag">{branch.fullAddress}</span>
                  ) : (
                    branch.fullAddress
                  )}
                </p>
                <p>
                  <Phone
                    size={15}
                    style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6, color: 'var(--accent-gold)' }}
                    aria-hidden="true"
                  />
                  {isPlaceholder(branch.phoneDisplay) ? (
                    <span className="placeholder-tag">{branch.phoneDisplay}</span>
                  ) : (
                    branch.phoneDisplay
                  )}
                </p>
                <p>
                  <Clock
                    size={15}
                    style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6, color: 'var(--accent-gold)' }}
                    aria-hidden="true"
                  />
                  {isPlaceholder(branch.openingHoursDisplay) ? (
                    <span className="placeholder-tag">{branch.openingHoursDisplay}</span>
                  ) : (
                    branch.openingHoursDisplay
                  )}
                </p>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginTop: 'auto' }}>
                <a
                  href={getBranchWhatsAppUrl(branch)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp btn-sm"
                >
                  <WhatsAppIcon className="inline-icon" />
                  WhatsApp
                </a>
                {branch.mapsDirectionsUrl && (
                  <a
                    href={branch.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                  >
                    Google Maps
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}

          <article className="contact-card">
            <div className="contact-card__icon" aria-hidden="true">
              <Instagram size={22} />
            </div>
            <h3>Connect With Us Online</h3>
            <div className="contact-card__list">
              <p>
                Message us anytime on WhatsApp for quick answers about menu favourites, timings, or
                group visits at either branch.
              </p>
              <p>
                <Mail
                  size={15}
                  style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6, color: 'var(--accent-gold)' }}
                  aria-hidden="true"
                />
                <strong>Email:</strong>{' '}
                {siteConfig.emailHref ? (
                  <a href={siteConfig.emailHref} style={{ color: 'var(--accent-gold-light)' }}>
                    {siteConfig.emailPlaceholder}
                  </a>
                ) : (
                  <span className="placeholder-tag">{siteConfig.emailPlaceholder}</span>
                )}
              </p>
              <p>
                <strong>Instagram:</strong>{' '}
                {siteConfig.isInstagramConfigured ? (
                  siteConfig.instagramHandle
                ) : (
                  <span className="placeholder-tag">{siteConfig.instagramHandle} (update URL)</span>
                )}
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginTop: 'auto' }}>
              <a
                href={getGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-sm"
              >
                <WhatsAppIcon className="inline-icon" />
                Chat on WhatsApp
              </a>
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-gold btn-sm"
              >
                <Instagram size={15} aria-hidden="true" />
                Instagram
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
