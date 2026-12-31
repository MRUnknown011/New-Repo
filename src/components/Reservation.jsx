import { useState } from 'react';
import { CalendarDays, CheckCircle2, Clock, MapPin, Users } from 'lucide-react';
import { branchList, siteConfig } from '../config/siteConfig.js';
import { buildReservationWhatsAppUrl } from '../utils/whatsapp.js';
import { WhatsAppIcon } from './WhatsAppButton.jsx';

const INITIAL_FORM = {
  name: '',
  phone: '',
  branchId: 'indapur',
  date: '',
  time: '',
  guests: '2',
  message: ''
};

export default function Reservation({ defaultBranchId = 'indapur', altBg = true }) {
  const [form, setForm] = useState({ ...INITIAL_FORM, branchId: defaultBranchId });
  const [errors, setErrors] = useState({});
  const [submissionInfo, setSubmissionInfo] = useState(null);

  const selectedBranch =
    siteConfig.branches[form.branchId] || siteConfig.branches.indapur;

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    const digits = form.phone.replace(/[^\d]/g, '');
    if (!digits || digits.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!form.branchId || !siteConfig.branches[form.branchId]) {
      nextErrors.branchId = 'Please choose Indapur or Baramati.';
    }
    if (!form.date) {
      nextErrors.date = 'Please pick a reservation date.';
    }
    if (!form.time) {
      nextErrors.time = 'Please select a preferred time.';
    }
    const guestCount = Number(form.guests);
    if (!guestCount || guestCount < 1 || guestCount > 25) {
      nextErrors.guests = 'Enter between 1 and 25 guests.';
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
      setSubmissionInfo(null);
      return;
    }

    const whatsappUrl = buildReservationWhatsAppUrl(form, selectedBranch);
    setSubmissionInfo({
      branchName: selectedBranch.name,
      whatsappUrl,
      date: form.date,
      time: form.time,
      guests: form.guests
    });

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="reservation"
      className={`section ${altBg ? 'section--alt' : ''}`}
      aria-labelledby="reservation-heading"
    >
      <div className="container">
        <div className="reservation-wrap">
          <div>
            <span className="eyebrow">Table Request</span>
            <h2 id="reservation-heading">Reserve Your Table</h2>
            <p className="section-subtitle">
              Planning a coffee catch-up, birthday meetup, or relaxed evening? Choose your branch
              and send your table request directly over WhatsApp — no email required.
            </p>

            <ul className="reservation-points">
              <li className="reservation-point">
                <MapPin size={20} aria-hidden="true" />
                <div>
                  <h3>Branch-Specific Routing</h3>
                  <p>Requests go straight to your selected Indapur or Baramati café WhatsApp.</p>
                </div>
              </li>
              <li className="reservation-point">
                <Clock size={20} aria-hidden="true" />
                <div>
                  <h3>Pending Until Confirmed</h3>
                  <p>
                    Submitting opens WhatsApp with your details. Your table is only confirmed once
                    our café team replies.
                  </p>
                </div>
              </li>
              <li className="reservation-point">
                <Users size={20} aria-hidden="true" />
                <div>
                  <h3>Friends, Couples &amp; Groups</h3>
                  <p>Let us know any seating preference or occasion note in the message box.</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="reservation-card">
            <form onSubmit={handleSubmit} noValidate>
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="res-name" className="form-label">
                    Your Name <span>*</span>
                  </label>
                  <input
                    id="res-name"
                    name="name"
                    type="text"
                    className={`form-input ${errors.name ? 'form-input--error' : ''}`}
                    placeholder="e.g. Rohan Patil"
                    value={form.name}
                    onChange={handleChange}
                    autoComplete="name"
                    required
                  />
                  {errors.name && <span className="form-error">{errors.name}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="res-phone" className="form-label">
                    Phone Number <span>*</span>
                  </label>
                  <input
                    id="res-phone"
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

                <div className="form-group form-group--full">
                  <label htmlFor="res-branch" className="form-label">
                    Select Café Location <span>*</span>
                  </label>
                  <select
                    id="res-branch"
                    name="branchId"
                    className={`form-select ${errors.branchId ? 'form-select--error' : ''}`}
                    value={form.branchId}
                    onChange={handleChange}
                    required
                  >
                    {branchList.map((branch) => (
                      <option key={branch.id} value={branch.id}>
                        {branch.name}
                      </option>
                    ))}
                  </select>
                  {errors.branchId && <span className="form-error">{errors.branchId}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="res-date" className="form-label">
                    Reservation Date <span>*</span>
                  </label>
                  <input
                    id="res-date"
                    name="date"
                    type="date"
                    className={`form-input ${errors.date ? 'form-input--error' : ''}`}
                    value={form.date}
                    onChange={handleChange}
                    required
                  />
                  {errors.date && <span className="form-error">{errors.date}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="res-time" className="form-label">
                    Preferred Time <span>*</span>
                  </label>
                  <input
                    id="res-time"
                    name="time"
                    type="time"
                    className={`form-input ${errors.time ? 'form-input--error' : ''}`}
                    value={form.time}
                    onChange={handleChange}
                    required
                  />
                  {errors.time && <span className="form-error">{errors.time}</span>}
                </div>

                <div className="form-group form-group--full">
                  <label htmlFor="res-guests" className="form-label">
                    Number of Guests <span>*</span>
                  </label>
                  <input
                    id="res-guests"
                    name="guests"
                    type="number"
                    min="1"
                    max="25"
                    className={`form-input ${errors.guests ? 'form-input--error' : ''}`}
                    value={form.guests}
                    onChange={handleChange}
                    required
                  />
                  {errors.guests && <span className="form-error">{errors.guests}</span>}
                </div>

                <div className="form-group form-group--full">
                  <label htmlFor="res-message" className="form-label">
                    Additional Message (Optional)
                  </label>
                  <textarea
                    id="res-message"
                    name="message"
                    className="form-textarea"
                    placeholder="Corner booth, birthday celebration, group seating notes..."
                    value={form.message}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="mt-3">
                <button type="submit" className="btn btn-primary btn-block">
                  <CalendarDays size={18} aria-hidden="true" />
                  Request Table via WhatsApp
                </button>
              </div>

              <p className="reservation-notice">
                <strong>Important:</strong> Submitting this form opens WhatsApp with your booking
                request for <strong>{selectedBranch.name}</strong>. Your reservation remains{' '}
                <strong>pending until confirmed</strong> by the café.
              </p>

              {submissionInfo && (
                <div className="reservation-pending-box" role="status" aria-live="polite">
                  <h4>
                    <CheckCircle2
                      size={16}
                      style={{ display: 'inline', verticalAlign: '-3px', marginRight: 6 }}
                      aria-hidden="true"
                    />
                    WhatsApp Request Prepared — Pending Confirmation
                  </h4>
                  <p>
                    We prepared your table request for <strong>{submissionInfo.branchName}</strong>{' '}
                    ({submissionInfo.guests} guest{Number(submissionInfo.guests) > 1 ? 's' : ''} on{' '}
                    {submissionInfo.date} at {submissionInfo.time}). Please send the message in
                    WhatsApp — your booking is <strong>not confirmed</strong> until our team replies.
                  </p>
                  <a
                    href={submissionInfo.whatsappUrl}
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
