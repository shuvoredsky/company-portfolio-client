export interface SafeExternalUrl {
  href: string;
  hostname: string;
}

/**
 * Validates that an external URL uses strictly http: or https: protocol.
 * Rejects javascript:, data:, mailto:, ftp:, and malformed strings.
 */
export function parseSafeExternalUrl(raw?: string | null): SafeExternalUrl | null {
  if (!raw || typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return null;
    }
    if (!parsed.hostname) {
      return null;
    }
    return {
      href: parsed.toString(),
      hostname: parsed.hostname.replace(/^www\./i, ''),
    };
  } catch {
    return null;
  }
}

const GOOGLE_MAPS_HOSTS = new Set([
  'google.com',
  'www.google.com',
  'maps.google.com',
]);

/**
 * Strictly validates that a URL is an HTTPS Google Maps link on the allow-list
 * with no userinfo credentials. Returns false for empty, malformed, non-HTTPS,
 * lookalike, or non-map URLs.
 */
export function isValidGoogleMapsUrl(raw?: string | null): boolean {
  if (!raw || typeof raw !== 'string') return false;
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 500) return false;

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return false;
  }

  if (parsed.protocol !== 'https:') return false;
  if (parsed.username !== '' || parsed.password !== '') return false;

  const host = parsed.hostname.toLowerCase();
  const pathname = parsed.pathname;
  const hasMapsPath = pathname === '/maps' || pathname.startsWith('/maps/');

  if (GOOGLE_MAPS_HOSTS.has(host)) {
    return hasMapsPath;
  }

  if (host === 'goo.gl') {
    return hasMapsPath;
  }

  if (host === 'maps.app.goo.gl') {
    return pathname.length > 1;
  }

  return false;
}

