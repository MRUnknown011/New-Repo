import { Link } from 'react-router-dom';
import { ArrowRight, PenLine } from 'lucide-react';
import SociableKitEmbed from './SociableKitEmbed.jsx';

export default function ReviewsPreview() {
  return (
    <section className="section" aria-labelledby="home-reviews-heading">
      <div className="container">
        <div className="section-header section-header--center">
          <span className="eyebrow">Customer Voices</span>
          <h2 id="home-reviews-heading">What Our Customers Say</h2>
          <p className="section-subtitle">
            Honest feedback from real visitors across our Baramati and Indapur café branches.
          </p>
        </div>

        <SociableKitEmbed compact />

        <div className="reviews-cta-row">
          <Link to="/reviews" className="btn btn-outline-gold">
            View All Reviews
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <Link to="/reviews#write-review" className="btn btn-primary">
            <PenLine size={17} aria-hidden="true" />
            Write a Review
          </Link>
        </div>
      </div>
    </section>
  );
}
