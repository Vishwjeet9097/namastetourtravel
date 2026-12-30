const DEFAULT_LAUNCH_AT = '2027-01-01T00:00:00+05:30';

export interface LaunchCountdown {
  isLive: boolean;
  launchTimestamp: number;
  remainingMs: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function cleanEnv(value: unknown): string {
  return String(value ?? '')
    .trim()
    .replace(/^['"]+|['"]+$/g, '')
    .trim();
}

/**
 * Parses VITE_LAUNCH_AT into a millisecond timestamp (IST-aware).
 * Supports full ISO-8601 strings (e.g. 2027-01-01T00:00:00+05:30) as well as
 * simple YYYY-MM-DD or YYYY/MM/DD dates (interpreted as 00:00:00 IST).
 */
export function parseLaunchTimestamp(raw: unknown = import.meta.env.VITE_LAUNCH_AT): number {
  const value = cleanEnv(raw);
  if (!value) return Date.parse(DEFAULT_LAUNCH_AT);

  if (/^(false|no|0|off|live)$/i.test(value)) {
    return 0;
  }

  const ymd = value.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})$/);
  if (ymd) {
    const [, y, m, d] = ymd;
    const iso = `${y}-${String(Number(m)).padStart(2, '0')}-${String(Number(d)).padStart(2, '0')}T00:00:00+05:30`;
    const parsed = Date.parse(iso);
    if (Number.isFinite(parsed)) return parsed;
  }

  const parsed = Date.parse(value);
  if (Number.isFinite(parsed)) return parsed;

  return Date.parse(DEFAULT_LAUNCH_AT);
}

export const LAUNCH_TIMESTAMP = parseLaunchTimestamp();

export function getLaunchCountdown(
  targetTimestamp: number = LAUNCH_TIMESTAMP,
): LaunchCountdown {
  const now = Date.now();
  const remainingMs = Math.max(0, targetTimestamp - now);
  const isLive = remainingMs === 0;

  const totalSeconds = Math.floor(remainingMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    isLive,
    launchTimestamp: targetTimestamp,
    remainingMs,
    days,
    hours,
    minutes,
    seconds,
  };
}
