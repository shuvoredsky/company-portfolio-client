import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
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

  const paragraphs = [
    dict.about.paragraph1,
    dict.about.paragraph2,
    dict.about.paragraph3,
  ];

  return (
    <>
      <PageHero title={dict.about.metaTitle} />

      <Section>
        <Container className="max-w-4xl">
          <Card>
            <CardContent className="space-y-6 p-6 sm:p-10">
              {paragraphs.map((text, idx) => (
                <p
                  key={idx}
                  className="text-base leading-relaxed text-foreground sm:text-lg sm:leading-8"
                >
                  {text}
                </p>
              ))}
            </CardContent>
          </Card>
        </Container>
      </Section>
    </>
  );
}
