import { AppShell } from './components/AppShell';
import { HeroSection } from './components/HeroSection';
import { FeaturedAttractions } from './components/FeaturedAttractions';
import { MapPreview } from './components/MapPreview';
import { Testimonials } from './components/Testimonials';
import { CTABanner } from './components/CTABanner';

export default function HomePage() {
  return (
    <AppShell bare>
      <HeroSection />
      <div className="pt-28 sm:pt-36" />
      <FeaturedAttractions />
      <MapPreview />
      <Testimonials />
      <CTABanner />
    </AppShell>
  );
}
