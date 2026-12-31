import { Link } from 'react-router-dom';
import { ArrowRight, Coffee, Sparkles, Users } from 'lucide-react';
import SEO from '../seo/SEO.jsx';
import { buildAboutSchema } from '../seo/structuredData.js';
import PageHero from '../components/PageHero.jsx';
import About from '../components/About.jsx';
import Gallery from '../components/Gallery.jsx';

const JOURNEY_STEPS = [
  {
    icon: Coffee,
    title: 'Our Coffee Philosophy',
    text: 'Every cup starts with careful extraction, silky steamed milk, and balanced flavour profiles — whether you prefer bold espresso, smooth latte art, classic masala chai, or chilled iced coffee.'
  },
  {
    icon: Sparkles,
    title: 'Designed for Comfort',
    text: 'From deep espresso walls and dark walnut tables to warm amber lighting, we crafted an atmosphere where evenings slow down and conversations flow effortlessly.'
  },
  {
    icon: Users,
    title: 'Two Growing Communities',
    text: 'Serving guests across Baramati and Indapur, Maharashtra (directly in front of I College in Indapur), The Beans Talk brings friends, students, and families together over fresh brews and comfort food.'
  }
];

export default function AboutPage() {
  return (
    <>
      <SEO
        title="About Us | The Beans Talk Café – Baramati & Indapur"
        description="Discover the story, ambience, and coffee philosophy behind The Beans Talk. A warm neighborhood café serving Baramati and Indapur, Maharashtra with fresh brews, comfort food, and hospitality."
        path="/about"
        image="/images/interior-main.webp"
        structuredData={buildAboutSchema()}
      />

      <PageHero
        eyebrow="About The Beans Talk"
        title="More Than Just Coffee"
        subtitle="A cozy dark-espresso café brand built for warm conversations, freshly crafted drinks, comforting bites, and unhurried moments across Baramati and Indapur."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'About Us' }
        ]}
      />

      <About showHeading={false} />

      <section className="section section--alt" aria-labelledby="journey-heading">
        <div className="container">
          <div className="section-header section-header--center">
            <span className="eyebrow">Our Journey</span>
            <h2 id="journey-heading">What Makes Our Café Special</h2>
            <p className="section-subtitle">
              We focus on three everyday essentials: honest drinks made to order, inviting seating,
              and hospitality that feels familiar from your very first visit.
            </p>
          </div>

          <div className="features-grid" style={{ marginTop: 0 }}>
            {JOURNEY_STEPS.map(({ icon: Icon, title, text }) => (
              <article key={title} className="feature-card">
                <div className="feature-card__icon" aria-hidden="true">
                  <Icon size={23} strokeWidth={1.9} />
                </div>
                <h3 className="feature-card__title">{title}</h3>
                <p className="feature-card__text">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Gallery />

      <section className="section">
        <div className="container">
          <div className="cross-branch-banner">
            <div>
              <span className="eyebrow" style={{ marginBottom: '0.45rem' }}>
                Experience It Live
              </span>
              <h2>Visit Us in Baramati or Indapur</h2>
              <p className="mt-2">
                Explore our full café menu or grab directions to the branch closest to you.
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <Link to="/menu" className="btn btn-primary">
                Explore Menu
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link to="/locations" className="btn btn-secondary">
                Our Locations
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
