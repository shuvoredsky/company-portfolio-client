import { getCachedBanners } from '@/lib/api/server';
import { getSiteInfo } from '@/lib/siteInfo';
import { BannerSlider } from './BannerSlider';

export async function BannerSection() {
  const [{ data: banners }, siteInfo] = await Promise.all([
    getCachedBanners(),
    getSiteInfo(),
  ]);
  return <BannerSlider banners={banners} brandName={siteInfo.name} />;
}
