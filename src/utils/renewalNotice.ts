export interface RenewalNoticeConfig {
  enabled: boolean;
  noticeDate: string;
  delayMs: number;
  contactName: string;
  contactPhoneDigits: string;
  contactPhoneDisplay: string;
  contactPhoneTel: string;
  domain: string;
  initials: string;
}

const DEFAULT_DATE = '2027-12-25';
const DEFAULT_DOMAIN = 'namastetourtravel.in';
const DEFAULT_NAME = 'Vishwjeet Kumar';
const DEFAULT_PHONE = '7004456419';

function cleanEnv(value: unknown): string {
  return String(value ?? '')
    .trim()
    .replace(/^['"]+|['"]+$/g, '')
    .trim();
}

/**
 * Parses common date formats from env vars into canonical YYYY-MM-DD:
 * - YYYY-MM-DD or YYYY/MM/DD or YYYY.MM.DD
 * - DD-MM-YYYY or DD/MM/YYYY or DD.MM.YYYY
 */
function parseFlexibleDate(raw: string): string {
  const value = cleanEnv(raw);
  if (!value) return DEFAULT_DATE;

  const ymd = value.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})$/);
  if (ymd) {
    const [, y, m, d] = ymd;
    const month = Number(m);
    const day = Number(d);
    if (month >= 1 && month <= 12 && day >= 1 && day <= 31) {
      return `${y}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    }
  }

  const dmy = value.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})$/);
  if (dmy) {
    const [, d, m, y] = dmy;
    const month = Number(m);
    const day = Number(d);
    if (month >= 1 && month <= 12 && day >= 1 && day <= 31) {
      return `${y}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    }
  }

  return DEFAULT_DATE;
}

/**
 * Normalizes VITE_RENEWAL_DOMAIN. If set to a real domain (e.g. namastetourtravel.in),
 * strips protocol/path; if set to a toggle like "yes" or empty, uses DEFAULT_DOMAIN.
 * If explicitly set to "false"/"no"/"0"/"off", disables the notice.
 */
function parseDomainConfig(raw: string): { domain: string; enabled: boolean } {
  const value = cleanEnv(raw);
  if (/^(false|no|0|off|disabled)$/i.test(value)) {
    return { domain: DEFAULT_DOMAIN, enabled: false };
  }
  const stripped = value.replace(/^https?:\/\//i, '').replace(/\/.*$/, '').trim();
  if (stripped && stripped.includes('.') && !/\s/.test(stripped)) {
    return { domain: stripped, enabled: true };
  }
  return { domain: DEFAULT_DOMAIN, enabled: true };
}

function normalizePhone(raw: string): {
  digits: string;
  display: string;
  tel: string;
} {
  const cleaned = cleanEnv(raw).replace(/\D/g, '');
  const tenDigits = cleaned.length > 10 ? cleaned.slice(-10) : cleaned;
  const fullDigits = tenDigits.length === 10 ? `91${tenDigits}` : cleaned;
  const display =
    tenDigits.length === 10
      ? `+91 ${tenDigits.slice(0, 5)} ${tenDigits.slice(5)}`
      : cleanEnv(raw);
  return {
    digits: fullDigits,
    display,
    tel: `tel:+${fullDigits}`,
  };
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'MT';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

const rawDate = cleanEnv(import.meta.env.VITE_RENEWAL_NOTICE_DATE);
const rawDelay = Number(cleanEnv(import.meta.env.VITE_RENEWAL_NOTICE_DELAY_MS) || 5000);
const rawName = cleanEnv(import.meta.env.VITE_RENEWAL_CONTACT_NAME) || DEFAULT_NAME;
const rawPhone = cleanEnv(import.meta.env.VITE_RENEWAL_CONTACT_PHONE) || DEFAULT_PHONE;
const domainConfig = parseDomainConfig(cleanEnv(import.meta.env.VITE_RENEWAL_DOMAIN));
const normalizedPhone = normalizePhone(rawPhone);

export const RENEWAL_CONFIG: RenewalNoticeConfig = {
  enabled: domainConfig.enabled,
  noticeDate: parseFlexibleDate(rawDate),
  delayMs: Number.isFinite(rawDelay) && rawDelay >= 0 ? rawDelay : 5000,
  contactName: rawName,
  contactPhoneDigits: normalizedPhone.digits,
  contactPhoneDisplay: normalizedPhone.display,
  contactPhoneTel: normalizedPhone.tel,
  domain: domainConfig.domain,
  initials: getInitials(rawName),
};

/** Returns today's date as YYYY-MM-DD in India Standard Time (Asia/Kolkata). */
export function getTodayIsoIST(): string {
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kolkata',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).formatToParts(new Date());
    const y = parts.find((p) => p.type === 'year')?.value;
    const m = parts.find((p) => p.type === 'month')?.value;
    const d = parts.find((p) => p.type === 'day')?.value;
    if (y && m && d) return `${y}-${m}-${d}`;
  } catch {
    // Fallback to local system date below
  }
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** True when renewal notice is enabled and today (IST) is on or after the configured date. */
export function isRenewalNoticeDue(
  noticeDate: string = RENEWAL_CONFIG.noticeDate,
): boolean {
  if (!RENEWAL_CONFIG.enabled) return false;
  const canonical = parseFlexibleDate(noticeDate);
  return getTodayIsoIST() >= canonical;
}

/** Formats YYYY-MM-DD (or flexible env date) as e.g. "25 December 2027". */
export function formatRenewalDate(
  noticeDate: string = RENEWAL_CONFIG.noticeDate,
): string {
  const canonical = parseFlexibleDate(noticeDate);
  const [year, month, day] = canonical.split('-').map(Number);
  const dt = new Date(Date.UTC(year, month - 1, day));
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(dt);
}

export function buildRenewalWhatsAppUrl(
  config: RenewalNoticeConfig = RENEWAL_CONFIG,
): string {
  const formattedDate = formatRenewalDate(config.noticeDate);
  const text = `Hello ${config.contactName}, I would like to renew the domain and hosting for ${config.domain} (Renewal date: ${formattedDate}). Please share the renewal details.`;
  return `https://wa.me/${config.contactPhoneDigits}?text=${encodeURIComponent(text)}`;
}
