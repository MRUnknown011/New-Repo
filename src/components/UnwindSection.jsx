const UNWIND_CARDS = [
  {
    src: '/images/coffee-espresso.webp',
    alt: 'Rich golden crema espresso extraction at The Beans Talk coffee bar',
    title: 'Slow-Crafted Espresso',
    description: 'Every shot is pulled carefully for bold aroma, balanced bitterness, and smooth crema.'
  },
  {
    src: '/images/location-baramati.webp',
    alt: 'Warm leather booth seating nook lit by a brass lamp inside The Beans Talk',
    title: 'Corners Made for Talks',
    description: 'Soft golden light and relaxed seating that invite friends to stay a little longer.'
  },
  {
    src: '/images/interior-main.webp',
    alt: 'Dark wood tables and glowing Edison lights in The Beans Talk café interior',
    title: 'Evenings That Feel Warm',
    description: 'Unwind after college or work in a calm espresso-toned café designed around comfort.'
  }
];

export default function UnwindSection() {
  return (
    <section className="section section--alt" aria-labelledby="unwind-heading">
      <div className="container">
        <div className="section-header section-header--center">
          <span className="eyebrow">The Atmosphere</span>
          <h2 id="unwind-heading">A Place to Unwind</h2>
          <p className="section-subtitle">
            From rich afternoon pours to relaxed evening meetups, step into a café space built for
            comfort, warmth, and easy conversation.
          </p>
        </div>

        <div className="unwind-grid">
          {UNWIND_CARDS.map((card) => (
            <article key={card.title} className="unwind-card">
              <div className="unwind-card__media">
                <img
                  src={card.src}
                  alt={card.alt}
                  width="800"
                  height="600"
                  loading="lazy"
                />
              </div>
              <div className="unwind-card__body">
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
