import { Armchair, Coffee, UtensilsCrossed } from 'lucide-react';

const FEATURES = [
  {
    icon: Coffee,
    title: 'Premium Coffee & Beverages',
    text: 'Carefully pulled espresso classics, velvety hot lattes, dark mochas, and refreshing chilled coffee blends crafted to order.'
  },
  {
    icon: UtensilsCrossed,
    title: 'Delicious Food & Snacks',
    text: 'Toasted brioche burgers, grilled club sandwiches, crisp peri-peri fries, and indulgent desserts paired for every cup.'
  },
  {
    icon: Armchair,
    title: 'Cozy Ambience Always',
    text: 'Warm ambient lighting, dark wood textures, and comfortable seating designed for unhurried catch-ups with friends and family.'
  }
];

export default function FeatureCards() {
  return (
    <section className="section" aria-label="Why visit The Beans Talk" style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="features-grid">
          {FEATURES.map(({ icon: Icon, title, text }) => (
            <article key={title} className="feature-card">
              <div className="feature-card__icon" aria-hidden="true">
                <Icon size={23} strokeWidth={1.9} />
              </div>
              <h2 className="feature-card__title" style={{ fontSize: '1.25rem' }}>
                {title}
              </h2>
              <p className="feature-card__text">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
