import Hero from '@/components/sections/Hero';
import BigStatementMarquee from '@/components/sections/BigStatementMarquee';
import TechMarquee from '@/components/sections/TechMarquee';
import Stats from '@/components/sections/Stats';
import Services from '@/components/sections/Services';
import Process from '@/components/sections/Process';
import Work from '@/components/sections/Work';
import Testimonial from '@/components/sections/Testimonial';
import CtaBand from '@/components/sections/CtaBand';

export default function HomePage() {
  return (
    <>
      <Hero />
      <BigStatementMarquee />
      <TechMarquee />
      <Stats />
      <Services />
      <Process />
      <Work />
      <Testimonial />
      <CtaBand />
    </>
  );
}
