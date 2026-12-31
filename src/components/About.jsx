import { Award, HeartHandshake, Sofa } from 'lucide-react';
import { siteConfig } from '../config/siteConfig.js';

const PILLARS = [
  {
    icon: Award,
    title: 'Quality',
    text: 'Freshly brewed espresso, balanced recipes, and crisp food served hot.'
  },
  {
    icon: Sofa,
    title: 'Comfort',
    text: 'Warm ambient lighting and cozy seating built for lingering conversations.'
  },
  {
    icon: HeartHandshake,
    title: 'Hospitality',
    text: 'Friendly, attentive service that makes every visit feel effortlessly welcome.'
  }
];

export default function About({ showHeading = true }) {
  return (
    <section className="section" aria-label="About The Beans Talk">
      <div className="container">
        <div className="about-grid">
          <div className="about-media">
            <img
              src="/images/interior-main.webp"
              alt="Warm dark-wood interior seating and glowing pendant lighting inside The Beans Talk café"
              width="1280"
              height="880"
              loading="lazy"
            />
          </div>

          <div className="about-content">
            <span className="eyebrow">Our Story</span>
            {showHeading ? (
              <h2>More Than Just Coffee</h2>
            ) : (
              <h2>Coffee Crafted Around Connection</h2>
            )}
            <p className="mt-2">
              {siteConfig.brandName} was created around a simple idea: great coffee tastes even
              better in a space where you can slow down, share a table, and truly enjoy the moment.
            </p>
            <p>
              Across both our Indapur and Baramati branches in Maharashtra, every detail is shaped
              for comfort — from the aroma of freshly pulled espresso and indulgent chilled drinks
              to toasted burgers, sandwiches, and desserts made to bring people together.
            </p>

            <div className="about-pillars">
              {PILLARS.map(({ icon: Icon, title, text }) => (
                <div key={title} className="pillar">
                  <div className="pillar__icon" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="stats-row" aria-label="The Beans Talk at a glance">
          {siteConfig.stats.map((stat) => (
            <div key={stat.label} className="stat-card">
              <div className="stat-card__value">{stat.value}</div>
              <div className="stat-card__label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
