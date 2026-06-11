import { Nav } from '@/components/nav';
import { Hero } from '@/components/hero';
import { MissionBand } from '@/components/mission-band';
import { About } from '@/components/about';
import { ToolGallery } from '@/components/tool-gallery';
import { Marquee } from '@/components/marquee';
import { Services } from '@/components/services';
import { AgentDemo } from '@/components/agent-demo';
import { CaseStudy } from '@/components/case-study';
import { Pricing } from '@/components/pricing';
import { Process } from '@/components/process';
import { Team } from '@/components/team';
import { Testimonials } from '@/components/testimonials';
import { Stack } from '@/components/stack';
import { CTA } from '@/components/cta';
import { Footer } from '@/components/footer';

export default function HomePage() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <MissionBand />
        <About />
        <ToolGallery />
        <Marquee />
        <Services />
        <AgentDemo />
        <CaseStudy />
        <Pricing />
        <Process />
        <Team />
        <Testimonials />
        <Stack />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
