import { useState } from 'react';
import { CheckCircle2, Mail, MessageSquare, Send } from 'lucide-react';
import { branchList, siteConfig } from '../config/siteConfig.js';
import { buildWhatsAppUrl } from '../utils/whatsapp.js';
import { WhatsAppIcon } from './WhatsAppButton.jsx';

const INITIAL_CONTACT = {
  name: '',
  phone: '',
  email: '',
  branchId: 'baramati',
  subject: '',
  message: ''
};

export default function ContactForm() {
  const [form, setForm] = useState(INITIAL_CONTACT);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);

  const selectedBranch =
    siteConfig.branches[form.branchId] || siteConfig.branches.baramati;

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    const digits = form.phone.replace(/[^\d]/g, '');
    if (!digits || digits.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address or leave it blank.';
    }
    if (!form.message.trim() || form.message.trim().length < 8) {
      nextErrors.message = 'Please write a short message (at least 8 characters).';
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

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmitted(null);
      return;
    }

    const lines = [
      `Hello ${selectedBranch.name}! I sent an enquiry via your website contact form.`,
      '',
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`
    ];
    if (form.email.trim()) lines.push(`Email: ${form.email.trim()}`);
    if (form.subject.trim()) lines.push(`Topic: ${form.subject.trim()}`);
    lines.push(`Message: ${form.message.trim()}`);

    const whatsappUrl = buildWhatsAppUrl({
      number: selectedBranch.whatsappNumber || siteConfig.whatsappNumber,
      message: lines.join('\n')
    });

    setSubmitted({
      branchName: selectedBranch.name,
      whatsappUrl
    });

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="section section--alt" aria-labelledby="contact-form-heading">
      <div className="container">
        <div className="reservation-wrap">
          <div>
            <span className="eyebrow">Send a Message</span>
            <h2 id="contact-form-heading">Have a Question?</h2>
            <p className="section-subtitle">
              Ask about our menu, group hangouts, birthday celebrations, directions, or café
              timings in Baramati or Indapur.
            </p>

            <ul className="reservation-points">
              <li className="reservation-point">
                <MessageSquare size={20} aria-hidden="true" />
                <div>
                  <h3>Direct WhatsApp Handoff</h3>
                  <p>
                    Since this site has no backend mail server, submitting prepares a neat message
                    for your selected branch on WhatsApp.
                  </p>
                </div>
              </li>
              <li className="reservation-point">
                <Mail size={20} aria-hidden="true" />
                <div>
                  <h3>Email Placeholder</h3>
                  <p>
                    {siteConfig.emailHref ? (
                      <a
                        href={siteConfig.emailHref}
                        style={{ color: 'var(--accent-gold-light)' }}
                      >
                        {siteConfig.emailPlaceholder}
                      </a>
                    ) : (
                      <span className="placeholder-tag">{siteConfig.emailPlaceholder}</span>
                    )}
                  </p>
                </div>
              </li>
            </ul>
          </div>

          <div className="reservation-card">
            <form onSubmit={handleSubmit} noValidate>
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="contact-name" className="form-label">
                    Your Name <span>*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    className={`form-input ${errors.name ? 'form-input--error' : ''}`}
                    placeholder="e.g. Sneha Kulkarni"
                    value={form.name}
                    onChange={handleChange}
                    autoComplete="name"
                    required
                  />
                  {errors.name && <span className="form-error">{errors.name}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="contact-phone" className="form-label">
                    Phone Number <span>*</span>
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    className={`form-input ${errors.phone ? 'form-input--error' : ''}`}
                    placeholder="10-digit mobile number"
                    value={form.phone}
                    onChange={handleChange}
                    autoComplete="tel"
                    required
                  />
                  {errors.phone && <span className="form-error">{errors.phone}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="contact-email" className="form-label">
                    Email (Optional)
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    className={`form-input ${errors.email ? 'form-input--error' : ''}`}
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                    autoComplete="email"
                  />
                  {errors.email && <span className="form-error">{errors.email}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="contact-branch" className="form-label">
                    Branch <span>*</span>
                  </label>
                  <select
                    id="contact-branch"
                    name="branchId"
                    className="form-select"
                    value={form.branchId}
                    onChange={handleChange}
                  >
                    {branchList.map((branch) => (
                      <option key={branch.id} value={branch.id}>
                        {branch.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group form-group--full">
                  <label htmlFor="contact-subject" className="form-label">
                    Subject (Optional)
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    className="form-input"
                    placeholder="e.g. Group seating, menu enquiry, feedback"
                    value={form.subject}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group form-group--full">
                  <label htmlFor="contact-message" className="form-label">
                    Message <span>*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    className={`form-textarea ${errors.message ? 'form-input--error' : ''}`}
                    placeholder="Write your question or enquiry here..."
                    value={form.message}
                    onChange={handleChange}
                    required
                  />
                  {errors.message && <span className="form-error">{errors.message}</span>}
                </div>
              </div>

              <div className="mt-3">
                <button type="submit" className="btn btn-primary btn-block">
                  <Send size={17} aria-hidden="true" />
                  Send Enquiry via WhatsApp
                </button>
              </div>

              <p className="reservation-notice">
                <strong>Note:</strong> Messages open in WhatsApp for{' '}
                <strong>{selectedBranch.name}</strong> so our team can respond directly.
              </p>

              {submitted && (
                <div className="reservation-pending-box" role="status" aria-live="polite">
                  <h4>
                    <CheckCircle2
                      size={16}
                      style={{ display: 'inline', verticalAlign: '-3px', marginRight: 6 }}
                      aria-hidden="true"
                    />
                    Message Ready on WhatsApp
                  </h4>
                  <p>
                    Your enquiry for <strong>{submitted.branchName}</strong> is ready to send in
                    WhatsApp. Our café team will get back to you as soon as possible.
                  </p>
                  <a
                    href={submitted.whatsappUrl}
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
