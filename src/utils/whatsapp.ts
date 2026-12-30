import { OFFICE_INFO } from '../data/pages';

export const WHATSAPP_DISPLAY = OFFICE_INFO.whatsapp;
export const WHATSAPP_NUMBER = OFFICE_INFO.whatsapp.replace(/[^\d]/g, '');

export interface BookingPrefill {
  category:
    | 'Tour Packages'
    | 'Tour Guide'
    | 'Transport'
    | 'Hotel'
    | 'Visa'
    | 'Air Ticket';
  subject: string;
  pickupCity?: string;
  dropCity?: string;
  travelDate?: string;
  vehicle?: string;
  guests?: string;
  language?: string;
  notes?: string;
}

/**
 * Normalizes an Indian mobile number by stripping formatting and optional
 * +91 / 91 / leading 0 country/trunk prefixes.
 */
export function normalizeIndianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

/**
 * Validates an Indian 10-digit mobile number (starts with 6, 7, 8, or 9).
 */
export function validateIndianPhone(raw: string): {
  valid: boolean;
  normalized: string;
  error?: string;
} {
  const cleaned = raw.trim();
  if (!cleaned) {
    return {
      valid: false,
      normalized: '',
      error: 'Please enter your 10-digit mobile / WhatsApp number.',
    };
  }
  const normalized = normalizeIndianPhone(cleaned);
  if (!/^[6-9]\d{9}$/.test(normalized)) {
    return {
      valid: false,
      normalized,
      error: 'Enter a valid 10-digit Indian mobile number (starting with 6–9).',
    };
  }
  return { valid: true, normalized };
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/**
 * Opens WhatsApp via a synthetic anchor click rather than window.open
 * so links behave reliably in sandboxed/iframe preview contexts.
 */
export function launchWhatsApp(message: string): string {
  const url = buildWhatsAppUrl(message);
  if (typeof document !== 'undefined') {
    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }
  return url;
}

export function formatBookingMessage(fields: {
  category: string;
  subject: string;
  name?: string;
  phone?: string;
  pickupCity?: string;
  dropCity?: string;
  travelDate?: string;
  vehicle?: string;
  guests?: string;
  language?: string;
  notes?: string;
}): string {
  const lines = [
    `*Namasté Tour & Travels — ${fields.category} Enquiry*`,
    `--------------------------------`,
    `• *Request:* ${fields.subject}`,
  ];
  if (fields.vehicle) lines.push(`• *Vehicle:* ${fields.vehicle}`);
  if (fields.pickupCity) lines.push(`• *Pickup:* ${fields.pickupCity}`);
  if (fields.dropCity) lines.push(`• *Drop:* ${fields.dropCity}`);
  if (fields.travelDate) lines.push(`• *Date:* ${fields.travelDate}`);
  if (fields.guests) lines.push(`• *Travelers:* ${fields.guests}`);
  if (fields.language) lines.push(`• *Guide Language:* ${fields.language}`);
  if (fields.name) lines.push(`• *Name:* ${fields.name}`);
  if (fields.phone) lines.push(`• *Phone:* +91 ${normalizeIndianPhone(fields.phone)}`);
  if (fields.notes) lines.push(`• *Note:* ${fields.notes}`);
  lines.push(`--------------------------------`);
  lines.push(`Please share fare and availability on WhatsApp. Thank you!`);
  return lines.join('\n');
}
