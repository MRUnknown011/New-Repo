import { siteConfig } from '../config/siteConfig.js';

/**
 * Strips '+' and whitespace from a configured WhatsApp number.
 * Keeps placeholder string intact so owners can spot unconfigured links immediately.
 */
export function normalizeWhatsAppNumber(rawNumber) {
  const candidate = (rawNumber || siteConfig.whatsappNumber || '').trim();
  if (!candidate || candidate === 'OWNER_PHONE_NUMBER') {
    return 'OWNER_PHONE_NUMBER';
  }
  return candidate.replace(/[^\d]/g, '');
}

/**
 * Builds a properly encoded WhatsApp chat URL.
 * Format: https://wa.me/OWNER_PHONE_NUMBER?text=ENCODED_MESSAGE
 */
export function buildWhatsAppUrl({ number, message } = {}) {
  const phone = normalizeWhatsAppNumber(number);
  const text = encodeURIComponent(message || siteConfig.defaultWhatsAppMessage);
  return `https://wa.me/${phone}?text=${text}`;
}

/**
 * General café enquiry URL.
 */
export function getGeneralWhatsAppUrl() {
  return buildWhatsAppUrl({
    number: siteConfig.whatsappNumber,
    message: siteConfig.defaultWhatsAppMessage
  });
}

/**
 * Branch-specific WhatsApp enquiry URL.
 */
export function getBranchWhatsAppUrl(branch, customMessage) {
  const message =
    customMessage ||
    `Hello! I would like to know more about ${branch.name} (${branch.city}).`;
  return buildWhatsAppUrl({
    number: branch.whatsappNumber || siteConfig.whatsappNumber,
    message
  });
}

/**
 * Builds a formatted WhatsApp reservation request message for the chosen branch.
 * Note: This only sends a request — reservations remain pending until confirmed by the café.
 */
export function buildReservationWhatsAppUrl(formValues, branch) {
  const lines = [
    `Hello ${branch.name}! I would like to request a table reservation.`,
    '',
    `Branch: ${branch.name}`,
    `Name: ${formValues.name.trim()}`,
    `Phone: ${formValues.phone.trim()}`,
    `Date: ${formValues.date}`,
    `Time: ${formValues.time}`,
    `Guests: ${formValues.guests}`
  ];

  if (formValues.message && formValues.message.trim()) {
    lines.push(`Additional Note: ${formValues.message.trim()}`);
  }

  lines.push('', 'Please confirm table availability. Thank you!');

  return buildWhatsAppUrl({
    number: branch.whatsappNumber || siteConfig.whatsappNumber,
    message: lines.join('\n')
  });
}
