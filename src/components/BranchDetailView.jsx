import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import SEO from '../seo/SEO.jsx';
import { buildBranchSchema, buildBreadcrumbSchema } from '../seo/structuredData.js';
import { getBranchWhatsAppUrl } from '../utils/whatsapp.js';
import { WhatsAppIcon } from '../components/WhatsAppButton.jsx';
import Reservation from '../components/Reservation.jsx';

export default function BranchDetailView({ branch, otherBranch }) {
  const isPlaceholder = (value) => value && value.includes('[');

  const structuredData = [
    buildBranchSchema(branch),
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Locations', path: '/locations' },
      { name: branch.name, path: branch.route }
    ])
  ];

  return (
    <>
      <SEO
        title={branch.seoTitle}
        description={branch.seoDescription}
        path={branch.route}
        image={branch.image}
        structuredData={structuredData}
      />

      <section className="location-hero" aria-labelledby="branch-hero-title">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <Link to="/locations">Locations</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span aria-current="page" style={{ color: 'var(--text-primary)' }}>
              {branch.shortName}
            </span>
          </nav>

          <div className="location-hero__grid">
            <div>
              <span className="eyebrow">{branch.heroEyebrow}</span>
              <h1 id="branch-hero-title">{branch.h1}</h1>
              <p className="section-subtitle" style={{ maxWidth: '58ch' }}>
                {branch.heroSummary}
              </p>

              <div className="hero__actions" style={{ marginTop: '1.8rem', marginBottom: 0 }}>
                {branch.mapsDirectionsUrl ? (
                  <a
                    href={branch.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    Get Directions
                    <ExternalLink size={16} aria-hidden="true" />
                  </a>
                ) : (
                  <a href="#branch-map" className="btn btn-primary">
                    View Branch Details
                  </a>
                )}

                <a
                  href={getBranchWhatsAppUrl(branch)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                >
                  <WhatsAppIcon className="inline-icon" />
                  WhatsApp {branch.shortName}
                </a>
              </div>
            </div>

            <div className="location-hero__media">
              <img
                src={branch.image}
                alt={branch.imageAlt}
                width="1000"
                height="750"
                fetchPriority="high"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="branch-map" aria-labelledby="branch-info-heading">
        <div className="container">
          <div className="branch-detail-grid">
            <div className="branch-info-panel">
              <span className="eyebrow" style={{ marginBottom: 0 }}>Branch Information</span>
              <h2 id="branch-info-heading" style={{ fontSize: '1.85rem' }}>
                Visit {branch.shortName}
              </h2>

              <ul className="location-info-list">
                <li className="location-info-item">
                  <MapPin size={19} aria-hidden="true" />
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
                  <Phone size={19} aria-hidden="true" />
                  <div>
                    <strong>Phone:</strong>{' '}
                    {isPlaceholder(branch.phoneDisplay) ? (
                      <span className="placeholder-tag">{branch.phoneDisplay}</span>
                    ) : (
                      branch.phoneDisplay
                    )}
                  </div>
                </li>
                <li className="location-info-item">
                  <Clock size={19} aria-hidden="true" />
                  <div>
                    <strong>Opening Hours:</strong>{' '}
                    {isPlaceholder(branch.openingHoursDisplay) ? (
                      <span className="placeholder-tag">{branch.openingHoursDisplay}</span>
                    ) : (
                      branch.openingHoursDisplay
                    )}
                  </div>
                </li>
              </ul>

              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                {branch.landmarkNote}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.7rem', marginTop: 'auto' }}>
                <Link to="/menu" className="btn btn-outline-gold btn-sm">
                  View Full Menu
                </Link>
                <a
                  href={getBranchWhatsAppUrl(branch)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp btn-sm"
                >
                  <WhatsAppIcon className="inline-icon" />
                  Ask on WhatsApp
                </a>
              </div>
            </div>

            <div className="map-frame" style={{ aspectRatio: 'auto', minHeight: '340px' }}>
              {branch.mapsEmbedUrl ? (
                <iframe
                  title={`Google Map showing ${branch.name}`}
                  src={branch.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              ) : (
                <div className="map-placeholder">
                  <MapPin size={34} aria-hidden="true" />
                  <div className="map-placeholder__title">
                    {branch.shortName} Map Embed Pending Address
                  </div>
                  <p className="map-placeholder__text">
                    Once the verified {branch.shortName} address is provided, update{' '}
                    <code>mapsEmbedUrl</code> and <code>mapsDirectionsUrl</code> inside{' '}
                    <code>src/config/siteConfig.js</code>.
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="features-grid">
            {branch.highlights.map((item) => (
              <article key={item.title} className="feature-card">
                <h3 className="feature-card__title">{item.title}</h3>
                <p className="feature-card__text">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="branch-story-heading">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Local Experience</span>
            <h2 id="branch-story-heading">{branch.localStory.heading}</h2>
            {branch.localStory.paragraphs.map((para, i) => (
              <p key={i} className="section-subtitle" style={{ maxWidth: '72ch' }}>
                {para}
              </p>
            ))}
            <div className="popular-picks" aria-label={`Popular picks at ${branch.name}`}>
              {branch.popularPicks.map((pick) => (
                <span key={pick} className="popular-pick-pill">
                  {pick}
                </span>
              ))}
            </div>
          </div>

          <div className="unwind-grid">
            {branch.galleryImages.map((img) => (
              <article key={img.src} className="unwind-card">
                <div className="unwind-card__media">
                  <img src={img.src} alt={img.alt} width="800" height="600" loading="lazy" />
                </div>
                <div className="unwind-card__body">
                  <p>{img.caption}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Reservation defaultBranchId={branch.id} />

      <section className="section">
        <div className="container">
          <div className="cross-branch-banner">
            <div>
              <span className="eyebrow" style={{ marginBottom: '0.45rem' }}>
                Also Visit
              </span>
              <h2>{otherBranch.name}</h2>
              <p className="mt-2">
                {otherBranch.addressVerified
                  ? otherBranch.fullAddress
                  : `Explore our second café branch in ${otherBranch.city}, ${otherBranch.state}.`}
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <Link to={otherBranch.route} className="btn btn-primary">
                View {otherBranch.shortName} Branch
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link to="/" className="btn btn-secondary">
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
