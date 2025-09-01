import { HeroSection } from '@/components/sections/hero';
import { ServicesSection } from '@/components/sections/services';
import { CTASection } from '@/components/sections/cta';

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <CTASection />
    </>
  );
}