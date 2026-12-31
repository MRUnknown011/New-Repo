import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import SEO from '../seo/SEO.jsx';
import { buildReviewsSchema } from '../seo/structuredData.js';
import PageHero from '../components/PageHero.jsx';
import SociableKitEmbed from '../components/SociableKitEmbed.jsx';
import WriteReviewForm from '../components/WriteReviewForm.jsx';

export default function ReviewsPage() {
  return (
    <>
      <SEO
        title="Customer Reviews | The Beans Talk – Baramati & Indapur Café"
        description="Read genuine customer reviews and share your experience at The Beans Talk café in Baramati and Indapur, Maharashtra. Powered by SociableKIT with zero fabricated testimonials."
        path="/reviews"
        image="/images/hero-latte.webp"
        structuredData={buildReviewsSchema()}
      />

      <PageHero
        eyebrow="Customer Voices"
        title="What Our Customers Say"
        subtitle="We believe real words from real guests speak louder than anything else. Read genuine experiences from visitors to The Beans Talk, or share your own visit below."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Reviews' }
        ]}
      >
        <a href="#write-review" className="btn btn-primary">
          Write a Review
          <ArrowRight size={17} aria-hidden="true" />
        </a>
        <Link to="/locations" className="btn btn-secondary">
          <MapPin size={16} aria-hidden="true" />
          Visit Our Branches
        </Link>
      </PageHero>

      <section className="section" aria-labelledby="reviews-feed-heading">
        <div className="container">
          <div className="section-header section-header--center">
            <span className="eyebrow">Verified Feed</span>
            <h2 id="reviews-feed-heading">Guest Reviews</h2>
            <p className="section-subtitle">
              Real names, star ratings, and honest reviews powered by SociableKIT — no fake
              testimonials or sample entries.
            </p>
          </div>

          <SociableKitEmbed />
        </div>
      </section>

      <WriteReviewForm />
    </>
  );
}
