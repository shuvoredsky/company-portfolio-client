import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { notFound } from 'next/navigation';
import { Suspense, type ReactNode } from 'react';
import { Brand } from '@/components/common/Brand';
import { Container } from '@/components/common/Container';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { Providers } from '@/components/providers/Providers';
import { siteConfig, type Locale } from '@/config/site';
import { isValidLocale, LOCALES } from '@/lib/i18n/config';
import { interpolate } from '@/lib/i18n/format';
import { getDictionary, type Dictionary } from '@/lib/i18n/getDictionary';
import { getOptimizedCloudinaryUrl } from '@/lib/images';
import { getFallbackSiteInfo, getSiteInfo } from '@/lib/siteInfo';
import '../globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans-app',
  display: 'swap',
});

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const resolvedLang = isValidLocale(lang) ? lang : siteConfig.defaultLocale;
  const dict = getDictionary(resolvedLang);
  const siteInfo = await getSiteInfo();
  const faviconUrl = siteInfo.logoUrl
    ? getOptimizedCloudinaryUrl(siteInfo.logoUrl, 128)
    : undefined;

  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: interpolate(dict.metadata.defaultTitle, { brand: siteInfo.name }),
      template: `%s | ${siteInfo.name}`,
    },
    description: interpolate(dict.metadata.defaultDescription, { brand: siteInfo.name }),
    ...(faviconUrl
      ? {
          icons: {
            icon: [{ url: faviconUrl }],
            shortcut: [{ url: faviconUrl }],
            apple: [{ url: faviconUrl }],
          },
        }
      : {}),
  };
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

async function SiteNavbar() {
  const siteInfo = await getSiteInfo();
  return <Navbar siteInfo={siteInfo} />;
}

async function SiteFooter({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const siteInfo = await getSiteInfo();
  return <Footer lang={lang} dict={dict} siteInfo={siteInfo} />;
}

function NavbarFallback() {
  const fallback = getFallbackSiteInfo();
  return (
    <header className="sticky top-0 z-40 w-full bg-primary text-primary-foreground">
      <Container className="flex h-16 items-center justify-between gap-4 sm:h-18">
        <Brand
          name={fallback.name}
          logoUrl={fallback.logoUrl}
          showNameWithLogo={fallback.showNameWithLogo}
          inverted
          priority
        />
      </Container>
    </header>
  );
}

export default async function LangRootLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  if (!isValidLocale(lang)) {
    notFound();
  }

  const dict = getDictionary(lang);
  const fallbackSiteInfo = getFallbackSiteInfo();

  return (
    <html lang={lang} className={plusJakartaSans.variable}>
      <body className="flex min-h-dvh flex-col bg-background font-sans text-foreground antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-accent-strong focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-accent-strong-foreground focus:shadow-lg"
        >
          {dict.nav.skipToContent}
        </a>

        <Providers lang={lang} dict={dict}>
          <Suspense fallback={<NavbarFallback />}>
            <SiteNavbar />
          </Suspense>
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Suspense fallback={<Footer lang={lang} dict={dict} siteInfo={fallbackSiteInfo} />}>
            <SiteFooter lang={lang} dict={dict} />
          </Suspense>
        </Providers>
      </body>
    </html>
  );
}
