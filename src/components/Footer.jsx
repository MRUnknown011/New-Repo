import { Link } from 'react-router-dom';
import { ArrowUp, Coffee, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { siteConfig } from '../config/siteConfig.js';
import { getGeneralWhatsAppUrl } from '../utils/whatsapp.js';
import { WhatsAppIcon } from './WhatsAppButton.jsx';

export default function Footer() {
  const year = new Date().getFullYear();
  const orderedBranches = [siteConfig.branches.baramati, siteConfig.branches.indapur];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <Link to="/" className="brand" aria-label={`${siteConfig.brandName} Home`}>
              <span className="brand__icon" aria-hidden="true">
                <Coffee size={21} />
              </span>
              <span className="brand__text">
                <span className="brand__name">{siteConfig.brandName}</span>
                <span className="brand__sub">Baramati • Indapur</span>
              </span>
            </Link>
            <p className="footer__text">
              Good coffee, comforting food, and warm conversations across our two Maharashtra
              branches in Baramati and Indapur.
            </p>
            <p className="footer__text" style={{ marginTop: '0.65rem', fontSize: '0.84rem' }}>
              <Mail
                size={14}
                style={{
                  display: 'inline',
                  verticalAlign: '-2px',
                  marginRight: 6,
                  color: 'var(--accent-gold)'
                }}
                aria-hidden="true"
              />
              {siteConfig.emailHref ? (
                <a href={siteConfig.emailHref} style={{ color: 'var(--accent-gold-light)' }}>
                  {siteConfig.emailPlaceholder}
                </a>
              ) : (
                siteConfig.emailPlaceholder
              )}
            </p>
            <div className="footer__socials">
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn"
                aria-label="Follow The Beans Talk on Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href={getGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn"
                aria-label="Message The Beans Talk on WhatsApp"
              >
                <WhatsAppIcon className="inline-icon" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="footer__heading">Quick Links</h3>
            <ul className="footer__links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/menu">Menu</Link></li>
              <li><Link to="/reviews">Read Reviews</Link></li>
              <li><Link to="/reviews#write-review">Write a Review</Link></li>
              <li><Link to="/locations">Our Locations</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          {orderedBranches.map((branch) => (
            <div key={branch.id}>
              <h3 className="footer__heading">{branch.shortName} Branch</h3>
              <div className="footer__branch-info">
                <p>
                  <MapPin
                    size={14}
                    style={{
                      display: 'inline',
                      verticalAlign: '-2px',
                      marginRight: 6,
                      color: 'var(--accent-gold)'
                    }}
                    aria-hidden="true"
                  />
                  {branch.fullAddress}
                </p>
                <p>
                  <Phone
                    size={14}
                    style={{
                      display: 'inline',
                      verticalAlign: '-2px',
                      marginRight: 6,
                      color: 'var(--accent-gold)'
                    }}
                    aria-hidden="true"
                  />
                  {branch.phoneDisplay}
                </p>
                <p style={{ marginTop: 4 }}>
                  <Link
                    to={branch.route}
                    style={{ color: 'var(--accent-gold-light)', fontWeight: 600 }}
                  >
                    View {branch.shortName} Branch →
                  </Link>
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="footer__bottom">
          <p>
            © {year} {siteConfig.brandName}. All rights reserved. Operating in Baramati &amp;
            Indapur, Maharashtra.
          </p>
          <button type="button" className="back-to-top" onClick={scrollToTop}>
            <ArrowUp size={15} />
            Back to Top
          </button>
        </div>
      </div>
    </footer>
  );
}
