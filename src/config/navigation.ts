export type NavKey = 'about' | 'press' | 'network' | 'recruitment' | 'contact';

export interface MainNavItem {
  key: NavKey;
  href: string;
}

/**
 * Single source of truth for main navbar, mobile menu & footer links.
 */
export const mainNavItems: readonly MainNavItem[] = [
  { key: 'about', href: '/about' },
  { key: 'press', href: '/press' },
  { key: 'network', href: '/network' },
  { key: 'recruitment', href: '/recruitment' },
  { key: 'contact', href: '/contact' },
] as const;

export type FooterExtraKey = 'applicationStatusLink';

export interface FooterExtraItem {
  key: FooterExtraKey;
  href: string;
}

/**
 * Extra links shown only in the Footer Quick Links section (excluded from main Navbar).
 */
export const footerExtraLinks: readonly FooterExtraItem[] = [
  { key: 'applicationStatusLink', href: '/application-status' },
] as const;

