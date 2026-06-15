import { Navbar } from '@/components/layout/Navbar';
import { HeroSection } from '@/components/home/HeroSection';
import { StatsBar } from '@/components/home/StatsBar';
import { FeaturedProjects } from '@/components/home/FeaturedProjects';
import { DeveloperBrands } from '@/components/home/DeveloperBrands';
import { WhyChooseUs } from '@/components/home/WhyChooseUs';
import { TestimonialsCarousel } from '@/components/home/TestimonialsCarousel';
import { BlogPreview } from '@/components/home/BlogPreview';
import { CTASection } from '@/components/home/CTASection';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppButton } from '@/components/ui/WhatsAppButton';
import { ScrollToTop } from '@/components/ui/ScrollToTop';

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <StatsBar />
        <FeaturedProjects />
        <DeveloperBrands />
        <WhyChooseUs />
        <TestimonialsCarousel />
        <BlogPreview />
        <CTASection />
      </main>
      <Footer />
      <WhatsAppButton />
      <ScrollToTop />
    </>
  );
}
