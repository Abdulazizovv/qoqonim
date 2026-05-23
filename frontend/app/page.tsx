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
      <div className="pt-24" />
      <FeaturedAttractions />
      <MapPreview />
      <Testimonials />
      <CTABanner />
    </AppShell>
  );
}
