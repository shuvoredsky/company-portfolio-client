'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Sprout } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { getOptimizedCloudinaryUrl } from '@/lib/images';
import { cn } from '@/lib/utils';

export interface BrandProps {
  name?: string;
  logoUrl?: string | null;
  showNameWithLogo?: boolean;
  inverted?: boolean;
  priority?: boolean;
  className?: string;
}

export function Brand({
  name = siteConfig.brandName,
  logoUrl = null,
  showNameWithLogo = true,
  inverted = false,
  priority = false,
  className,
}: BrandProps) {
  const [failedLogoUrl, setFailedLogoUrl] = useState<string | null>(null);

  const normalizedLogoUrl = logoUrl?.trim() || null;
  const showLogoImage = Boolean(normalizedLogoUrl && failedLogoUrl !== normalizedLogoUrl);
  const optimizedLogoSrc = showLogoImage && normalizedLogoUrl
    ? getOptimizedCloudinaryUrl(normalizedLogoUrl, 320)
    : null;
  const showTextName = !showLogoImage || showNameWithLogo;

  return (
    <span className={cn('inline-flex max-w-full min-w-0 items-center gap-2.5 select-none', className)}>
      {showLogoImage && optimizedLogoSrc ? (
        <span
          className={cn(
            'inline-flex h-10 shrink-0 items-center justify-center rounded-lg px-2 py-1 shadow-xs',
            inverted
              ? 'bg-card ring-1 ring-primary-foreground/20'
              : 'bg-card ring-1 ring-border',
          )}
        >
          <Image
            src={optimizedLogoSrc}
            alt={name}
            width={140}
            height={36}
            priority={priority}
            onError={() => setFailedLogoUrl(normalizedLogoUrl)}
            className="h-8 w-auto max-w-[112px] object-contain sm:max-w-[140px]"
          />
        </span>
      ) : (
        <span
          aria-hidden="true"
          className={cn(
            'inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl shadow-xs',
            inverted
              ? 'bg-primary-foreground/15 text-accent ring-1 ring-primary-foreground/25'
              : 'bg-primary text-primary-foreground',
          )}
        >
          <Sprout className="h-5 w-5" />
        </span>
      )}

      {showTextName && (
        <span
          className={cn(
            'truncate text-base font-bold tracking-tight sm:text-lg',
            inverted ? 'text-primary-foreground' : 'text-foreground',
          )}
        >
          {name}
        </span>
      )}
    </span>
  );
}
