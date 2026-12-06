import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Compass, MapPin, Sprout } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { PageHero } from '@/components/common/PageHero';
import { Section } from '@/components/common/Section';
import { Card, CardContent } from '@/components/ui/Card';
import { isValidLocale } from '@/lib/i18n/config';
import { interpolate } from '@/lib/i18n/format';
import { getDictionary } from '@/lib/i18n/getDictionary';
import { buildPageMetadata } from '@/lib/seo';
import { getSiteInfo } from '@/lib/siteInfo';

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
    path: '/about',
    title: dict.about.metaTitle,
    description: interpolate(dict.about.metaDescription, { brand: siteInfo.name }),
    brandName: siteInfo.name,
  });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();
  const dict = getDictionary(lang);

  const sections = [
    { key: 'estate', icon: MapPin, text: dict.about.paragraph1 },
    { key: 'stewardship', icon: Sprout, text: dict.about.paragraph2 },
    { key: 'welcome', icon: Compass, text: dict.about.paragraph3 },
  ] as const;

  return (
    <>
      <PageHero title={dict.about.metaTitle} />

      <Section className="bg-secondary/35">
        <Container className="max-w-4xl space-y-6 sm:space-y-8">
          {sections.map(({ key, icon: Icon, text }) => (
            <Card
              key={key}
              className="overflow-hidden border-l-4 border-l-primary shadow-xs transition-shadow duration-200 hover:shadow-md motion-reduce:transition-none"
            >
              <CardContent className="flex flex-col gap-4 p-6 sm:flex-row sm:items-start sm:gap-6 sm:p-8 lg:p-10">
                <span
                  aria-hidden="true"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/15"
                >
                  <Icon className="h-5 w-5" />
                </span>
                <p className="min-w-0 flex-1 text-base leading-7 text-foreground sm:text-lg sm:leading-8">
                  {text}
                </p>
              </CardContent>
            </Card>
          ))}
        </Container>
      </Section>
    </>
  );
}
