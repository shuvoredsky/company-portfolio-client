import { siteConfig } from '@/config/site';
import { getCachedSettings } from '@/lib/api/server';

export interface SiteInfo {
  name: string;
  shortName: string;
  logoUrl: string | null;
  showNameWithLogo: boolean;
  address: string;
  phone: string;
  email: string;
  mapUrl: string | null;
  social: typeof siteConfig.social;
}

function deriveShortName(name: string): string {
  const trimmed = name.trim();
  if (!trimmed || trimmed === siteConfig.brandName) {
    return siteConfig.brandShortName;
  }

  const words = trimmed
    .split(/\s+/)
    .map((word) => Array.from(word).filter((ch) => /[\p{L}\p{N}]/u.test(ch)))
    .filter((chars) => chars.length > 0);

  if (words.length >= 2) {
    const first = words[0]?.[0] ?? '';
    const second = words[1]?.[0] ?? '';
    return `${first}${second}`.toUpperCase();
  }

  if (words.length === 1 && words[0]) {
    return words[0].slice(0, 2).join('').toUpperCase();
  }

  return Array.from(trimmed).slice(0, 2).join('').toUpperCase() || siteConfig.brandShortName;
}

export function getFallbackSiteInfo(): SiteInfo {
  return {
    name: siteConfig.brandName,
    shortName: siteConfig.brandShortName,
    logoUrl: null,
    showNameWithLogo: true,
    address: siteConfig.contact.address,
    phone: siteConfig.contact.phone,
    email: siteConfig.contact.email,
    mapUrl: null,
    social: siteConfig.social,
  };
}

/**
 * Resolves live site branding and contact info from the backend Settings API
 * (cached via Next.js `'use cache'` with 60s revalidation), falling back to
 * `src/config/site.ts` when no settings have been saved yet or the API is unreachable.
 *
 * Once settings are saved in the admin dashboard, clearing an optional contact field
 * (address, phone, email) hides that field rather than reverting to placeholder text.
 */
export async function getSiteInfo(): Promise<SiteInfo> {
  const { data: settings, error } = await getCachedSettings();
  const hasSavedSettings = !error && settings.companyName !== null && settings.companyName.trim().length > 0;

  if (!hasSavedSettings) {
    return getFallbackSiteInfo();
  }

  const name = settings.companyName?.trim() || siteConfig.brandName;
  const logoUrl = settings.logo?.url?.trim() || null;

  return {
    name,
    shortName: deriveShortName(name),
    logoUrl,
    showNameWithLogo: settings.showNameWithLogo ?? true,
    address: settings.address?.trim() ?? '',
    phone: settings.phone?.trim() ?? '',
    email: settings.email?.trim() ?? '',
    mapUrl: settings.mapUrl?.trim() || null,
    social: siteConfig.social,
  };
}

