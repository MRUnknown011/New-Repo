import { Link } from 'react-router-dom';
import { ArrowRight, Coffee, MapPin, Sparkles } from 'lucide-react';
import { siteConfig } from '../config/siteConfig.js';

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="container hero__grid">
        <div>
          <span className="hero__badge">
            <Sparkles size={14} aria-hidden="true" />
            Baramati &amp; Indapur, Maharashtra
          </span>

          <h1 id="hero-heading" className="hero__title">
            Good Coffee.
            <br />
            <span className="accent-italic">Better Vibes.</span>
          </h1>

          <p className="hero__description">
            Welcome to {siteConfig.brandName} — your warm neighborhood coffee house crafted for
            slow mornings, rich espresso pours, comforting bites, and unforgettable conversations
            across our Baramati and Indapur branches.
          </p>

          <div className="hero__actions">
            <Link to="/menu" className="btn btn-primary">
              Explore Menu
              <ArrowRight size={18} aria-hidden="true" />
            </Link>

            <Link to="/locations" className="btn btn-secondary">
              <MapPin size={17} aria-hidden="true" />
              Find Our Locations
            </Link>
          </div>

          <div className="hero__meta">
            <div className="hero__meta-item">
              <Coffee size={17} aria-hidden="true" />
              <span>Freshly Brewed Daily</span>
            </div>
            <div className="hero__meta-item">
              <MapPin size={17} aria-hidden="true" />
              <span>Two Branches: Baramati &amp; Indapur</span>
            </div>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__image-frame">
            <img
              src="/images/hero-latte.webp"
              alt="Signature latte art poured in a dark ceramic cup on a warm wooden table at The Beans Talk"
              width="1200"
              height="900"
              fetchPriority="high"
            />
            <div className="hero__float-card">
              <div>
                <div className="hero__float-title">Hand-Poured Latte Craft</div>
                <div className="hero__float-sub">Rich espresso, silky microfoam, warm ambience</div>
              </div>
              <span className="hero__float-tag">Fresh Brew</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
