import { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Container } from '@/components/common/Container';
import { Section } from '@/components/common/Section';
import { BannerSection } from '@/components/home/BannerSection';
import { LatestPressSection } from '@/components/home/LatestPressSection';
import { RecruitmentModalLoader } from '@/components/home/RecruitmentModalLoader';
import { Skeleton } from '@/components/ui/Skeleton';
import { siteConfig } from '@/config/site';
import { isValidLocale } from '@/lib/i18n/config';
import { interpolate } from '@/lib/i18n/format';
import { getDictionary } from '@/lib/i18n/getDictionary';
import { buildPageMetadata } from '@/lib/seo';
import { getSiteInfo } from '@/lib/siteInfo';
import { parseSafeExternalUrl } from '@/lib/url';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isValidLocale(lang)) return {};
  const dict = getDictionary(lang);
  const siteInfo = await getSiteInfo();
  return buildPageMetadata({
    lang,
    path: '/',
    title: dict.home.metaTitle,
    description: interpolate(dict.home.metaDescription, { brand: siteInfo.name }),
    brandName: siteInfo.name,
  });
}

function BannerSkeleton() {
  return (
    <div className="aspect-[16/9] max-h-[620px] w-full bg-muted lg:aspect-[21/9]">
      <Skeleton className="h-full w-full rounded-none" />
    </div>
  );
}

function LatestPressSkeleton() {
  return (
    <Section>
      <Container className="space-y-8">
        <div className="space-y-2">
          <Skeleton className="h-8 w-52" />
          <Skeleton className="h-5 w-80 max-w-full" />
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {Array.from({ length: 3 }).map((_, idx) => (
            <Skeleton key={idx} className="h-60 w-full rounded-xl sm:h-72 sm:rounded-2xl" />
          ))}
        </div>
      </Container>
    </Section>
  );
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const siteInfo = await getSiteInfo();

  const sameAs = Object.values(siteInfo.social)
    .map((url) => parseSafeExternalUrl(url)?.href)
    .filter((href): href is string => Boolean(href));

  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteInfo.name,
    url: siteConfig.url,
    ...(siteInfo.logoUrl ? { logo: siteInfo.logoUrl } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };

  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteInfo.name,
    url: siteConfig.url,
  };

  const safeOrgJsonLd = JSON.stringify(organizationJsonLd).replace(/</g, '\\u003c');
  const safeSiteJsonLd = JSON.stringify(websiteJsonLd).replace(/</g, '\\u003c');

  return (
    <>
      <script type="application/ld+json">{safeOrgJsonLd}</script>
      <script type="application/ld+json">{safeSiteJsonLd}</script>

      <Suspense fallback={<BannerSkeleton />}>
        <BannerSection />
      </Suspense>

      <Suspense fallback={<LatestPressSkeleton />}>
        <LatestPressSection lang={lang} dict={dict} />
      </Suspense>

      <RecruitmentModalLoader brandName={siteInfo.name} />
    </>
  );
}
