import { Nav } from '@/components/Nav';
import { Hero } from '@/components/Hero';
import { Standards } from '@/components/Standards';
import { ProductSection } from '@/components/ProductSection';
import { HowItWorks } from '@/components/HowItWorks';
import { Vision } from '@/components/Vision';
import { SecurityGrid } from '@/components/SecurityGrid';
import { ScreenshotGallery } from '@/components/ScreenshotGallery';
import { DocumentsSection } from '@/components/DocumentsSection';
import { Plans } from '@/components/Plans';
import { FAQ } from '@/components/FAQ';
import { FinalCTA } from '@/components/FinalCTA';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Standards />
        <ProductSection />
        <HowItWorks />
        <Vision />
        <SecurityGrid />
        <ScreenshotGallery />
        <DocumentsSection />
        <Plans />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
