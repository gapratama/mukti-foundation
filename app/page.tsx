import { Hero, Stats, CampaignGrid, About, Testimonials, CTABanner } from '@/components/sections';
import { getFeaturedCampaigns } from '@/lib/data';

export default function HomePage() {
  const featuredCampaigns = getFeaturedCampaigns(3);

  return (
    <>
      <Hero />
      <Stats />
      <CampaignGrid campaigns={featuredCampaigns} />
      <About />
      <Testimonials />
      <CTABanner />
    </>
  );
}
