import { MapPin } from 'lucide-react';
import { buttonVariants } from '@/components/ui/Button';
import { isValidGoogleMapsUrl } from '@/lib/url';
import { cn } from '@/lib/utils';

export interface MapLinkProps {
  href: string | null | undefined;
  label: string;
  ariaLabel: string;
  variant?: 'light' | 'inverted';
  className?: string;
}

export function MapLink({
  href,
  label,
  ariaLabel,
  variant = 'light',
  className,
}: MapLinkProps) {
  if (!href || !isValidGoogleMapsUrl(href)) {
    return null;
  }

  const safeHref = href.trim();

  return (
    <a
      href={safeHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className={cn(
        buttonVariants({
          variant: variant === 'inverted' ? 'ghost' : 'outline',
          size: 'md',
        }),
        'min-h-10',
        variant === 'inverted' &&
          'border border-primary-foreground/25 bg-primary-foreground/10 text-primary-foreground hover:bg-primary-foreground/20 hover:text-accent focus-visible:ring-accent focus-visible:ring-offset-primary-deep',
        className,
      )}
    >
      <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}
