import type { Metadata } from 'next';
import { siteConfig, type Locale } from '@/config/site';
import { buildLocalizedPath } from '@/lib/i18n/config';

export interface PageMetadataOptions {
  lang: Locale;
  path?: string;
  title: string;
  description: string;
  brandName?: string;
  noIndex?: boolean;
  type?: 'website' | 'article';
  imageUrl?: string;
  publishedTime?: string;
}

export function stripControlChars(input: string): string {
  return input.replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim();
}

export function buildExcerpt(input: string, maxLength = 160): string {
  const clean = stripControlChars(input);
  if (clean.length <= maxLength) return clean;
  const sliced = clean.slice(0, maxLength - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  const base = lastSpace > maxLength * 0.6 ? sliced.slice(0, lastSpace) : sliced;
  return `${base.trimEnd()}…`;
}

export function buildPageMetadata({
  lang,
  path = '/',
  title,
  description,
  brandName,
  noIndex = false,
  type = 'website',
  imageUrl,
  publishedTime,
}: PageMetadataOptions): Metadata {
  const cleanTitle = stripControlChars(title);
  const cleanDescription = stripControlChars(description);
  const resolvedBrand = stripControlChars(brandName || siteConfig.brandName) || siteConfig.brandName;
  const canonicalPath = buildLocalizedPath(lang, path);
  const enPath = buildLocalizedPath('en', path);
  const itPath = buildLocalizedPath('it', path);

  const resolvedImageUrl = imageUrl || `${siteConfig.url}/${lang}/opengraph-image`;
  const ogImages = [
    {
      url: resolvedImageUrl,
      ...(imageUrl ? {} : { width: 1200, height: 630 }),
      alt: cleanTitle,
    },
  ];

  return {
    title: cleanTitle,
    description: cleanDescription,
    alternates: {
      canonical: `${siteConfig.url}${canonicalPath}`,
      languages: {
        en: `${siteConfig.url}${enPath}`,
        it: `${siteConfig.url}${itPath}`,
        'x-default': `${siteConfig.url}${enPath}`,
      },
    },
    openGraph:
      type === 'article'
        ? {
            title: `${cleanTitle} | ${resolvedBrand}`,
            description: cleanDescription,
            url: `${siteConfig.url}${canonicalPath}`,
            siteName: resolvedBrand,
            locale: lang === 'it' ? 'it_IT' : 'en_GB',
            type: 'article',
            ...(publishedTime ? { publishedTime } : {}),
            images: ogImages,
          }
        : {
            title: `${cleanTitle} | ${resolvedBrand}`,
            description: cleanDescription,
            url: `${siteConfig.url}${canonicalPath}`,
            siteName: resolvedBrand,
            locale: lang === 'it' ? 'it_IT' : 'en_GB',
            type: 'website',
            images: ogImages,
          },
    twitter: {
      card: 'summary_large_image',
      title: `${cleanTitle} | ${resolvedBrand}`,
      description: cleanDescription,
      images: [resolvedImageUrl],
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: false,
          },
        }
      : {}),
  };
}
