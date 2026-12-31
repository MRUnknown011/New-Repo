import { useState } from 'react';
import { CheckCircle2, ExternalLink, ShieldCheck, Star } from 'lucide-react';
import { siteConfig } from '../config/siteConfig.js';
import { buildWhatsAppUrl } from '../utils/whatsapp.js';
import { WhatsAppIcon } from './WhatsAppButton.jsx';

const INITIAL_REVIEW = {
  displayName: '',
  rating: 0,
  reviewText: '',
  email: ''
};

export default function WriteReviewForm() {
  const [form, setForm] = useState(INITIAL_REVIEW);
  const [hoverRating, setHoverRating] = useState(0);
  const [errors, setErrors] = useState({});
  const [submittedInfo, setSubmittedInfo] = useState(null);

  const writeReviewUrl = siteConfig.sociableKit?.writeReviewUrl || '';

  const validate = () => {
    const nextErrors = {};
    if (!form.displayName.trim() || form.displayName.trim().length < 2) {
      nextErrors.displayName = 'Please enter your full name or preferred display name.';
    }
    if (!form.rating || form.rating < 1 || form.rating > 5) {
      nextErrors.rating = 'Please select a star rating between 1 and 5.';
    }
    if (!form.reviewText.trim() || form.reviewText.trim().length < 10) {
      nextErrors.reviewText = 'Please write at least 10 characters about your visit.';
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address or leave this field blank.';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleRatingSelect = (stars) => {
    setForm((prev) => ({ ...prev, rating: stars }));
    if (errors.rating) {
      setErrors((prev) => ({ ...prev, rating: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmittedInfo(null);
      return;
    }

    const lines = [
      `Hello ${siteConfig.brandName}! I would like to submit a customer review for moderation.`,
      '',
      `Display Name: ${form.displayName.trim()}`,
      `Rating: ${form.rating} / 5 stars`,
      `Review: ${form.reviewText.trim()}`
    ];
    if (form.email.trim()) {
      lines.push(`Email: ${form.email.trim()}`);
    }

    const whatsappUrl = buildWhatsAppUrl({
      number: siteConfig.whatsappNumber,
      message: lines.join('\n')
    });

    setSubmittedInfo({
      displayName: form.displayName.trim(),
      rating: form.rating,
      whatsappUrl
    });

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="write-review"
      className="section section--alt"
      aria-labelledby="write-review-heading"
    >
      <div className="container">
        <div className="reservation-wrap">
          <div>
            <span className="eyebrow">Share Feedback</span>
            <h2 id="write-review-heading">Write a Review</h2>
            <p className="section-subtitle">
              Visited {siteConfig.brandName} in Baramati or Indapur? Tell future guests what you
              enjoyed — your display name will appear alongside your review once approved.
            </p>

            {writeReviewUrl && (
              <div className="mt-3">
                <a
                  href={writeReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  Submit on Official Review Page
                  <ExternalLink size={16} aria-hidden="true" />
                </a>
              </div>
            )}

            <ul className="reservation-points">
              <li className="reservation-point">
                <ShieldCheck size={20} aria-hidden="true" />
                <div>
                  <h3>Verified &amp; Moderated</h3>
                  <p>
                    We never auto-publish unverified submissions or invent fake testimonials. Every
                    review is reviewed before appearing publicly in the SociableKIT widget.
                  </p>
                </div>
              </li>
              <li className="reservation-point">
                <Star size={20} aria-hidden="true" />
                <div>
                  <h3>Your Name, Your Honest Voice</h3>
                  <p>
                    Share your preferred display name, a 1–5 star rating, and a few lines about
                    your coffee, food, or café ambience.
                  </p>
                </div>
              </li>
            </ul>
          </div>

          <div className="reservation-card">
            <form onSubmit={handleSubmit} noValidate>
              <div className="form-grid">
                <div className="form-group form-group--full">
                  <label htmlFor="review-name" className="form-label">
                    Full Name or Preferred Display Name <span>*</span>
                  </label>
                  <input
                    id="review-name"
                    name="displayName"
                    type="text"
                    className={`form-input ${errors.displayName ? 'form-input--error' : ''}`}
                    placeholder="Shown publicly alongside your review"
                    value={form.displayName}
                    onChange={handleChange}
                    autoComplete="name"
                    required
                  />
                  {errors.displayName && <span className="form-error">{errors.displayName}</span>}
                </div>

                <div className="form-group form-group--full">
                  <span id="review-rating-label" className="form-label">
                    Star Rating (1–5) <span>*</span>
                  </span>
                  <div
                    className="star-picker"
                    role="radiogroup"
                    aria-labelledby="review-rating-label"
                  >
                    {[1, 2, 3, 4, 5].map((star) => {
                      const active = star <= (hoverRating || form.rating);
                      return (
                        <button
                          key={star}
                          type="button"
                          role="radio"
                          aria-checked={form.rating === star}
                          aria-label={`${star} star${star > 1 ? 's' : ''}`}
                          className={`star-picker__btn ${active ? 'star-picker__btn--active' : ''}`}
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(0)}
                          onClick={() => handleRatingSelect(star)}
                        >
                          <Star
                            size={24}
                            fill={active ? 'currentColor' : 'none'}
                            strokeWidth={1.8}
                            aria-hidden="true"
                          />
                        </button>
                      );
                    })}
                    <span className="star-picker__value">
                      {form.rating ? `${form.rating} / 5` : 'Select rating'}
                    </span>
                  </div>
                  {errors.rating && <span className="form-error">{errors.rating}</span>}
                </div>

                <div className="form-group form-group--full">
                  <label htmlFor="review-text" className="form-label">
                    Written Review <span>*</span>
                  </label>
                  <textarea
                    id="review-text"
                    name="reviewText"
                    className={`form-textarea ${errors.reviewText ? 'form-input--error' : ''}`}
                    placeholder="Share what you liked about the coffee, food, seating, or service..."
                    value={form.reviewText}
                    onChange={handleChange}
                    required
                  />
                  {errors.reviewText && <span className="form-error">{errors.reviewText}</span>}
                </div>

                <div className="form-group form-group--full">
                  <label htmlFor="review-email" className="form-label">
                    Email (Optional)
                  </label>
                  <input
                    id="review-email"
                    name="email"
                    type="email"
                    className={`form-input ${errors.email ? 'form-input--error' : ''}`}
                    placeholder="Optional — never shown publicly"
                    value={form.email}
                    onChange={handleChange}
                    autoComplete="email"
                  />
                  {errors.email && <span className="form-error">{errors.email}</span>}
                </div>
              </div>

              <div className="mt-3">
                <button type="submit" className="btn btn-primary btn-block">
                  <Star size={17} aria-hidden="true" />
                  Submit Review for Moderation
                </button>
              </div>

              <p className="reservation-notice">
                <strong>Moderation Policy:</strong> Reviews are{' '}
                <strong>not published automatically</strong>. Submitting opens WhatsApp so the café
                team can verify and approve genuine feedback for display (until direct SociableKIT
                form collection is connected in <code>src/config/siteConfig.js</code>).
              </p>

              {submittedInfo && (
                <div className="reservation-pending-box" role="status" aria-live="polite">
                  <h4>
                    <CheckCircle2
                      size={16}
                      style={{ display: 'inline', verticalAlign: '-3px', marginRight: 6 }}
                      aria-hidden="true"
                    />
                    Review Prepared — Pending Moderation
                  </h4>
                  <p>
                    Thank you, <strong>{submittedInfo.displayName}</strong>! Your{' '}
                    {submittedInfo.rating}-star review is <strong>pending verification</strong> and
                    is not automatically published. Send the WhatsApp message so our team can
                    review it.
                  </p>
                  <a
                    href={submittedInfo.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-whatsapp btn-sm"
                    style={{ alignSelf: 'flex-start' }}
                  >
                    <WhatsAppIcon className="inline-icon" />
                    Re-open WhatsApp Message
                  </a>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
