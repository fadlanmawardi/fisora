import { Navbar } from '@/components/landing/Navbar';
import { Hero } from '@/components/landing/Hero';
import { Features } from '@/components/landing/Features';
import { PersonalFinance } from '@/components/landing/PersonalFinance';
import { SalesSection } from '@/components/landing/SalesSection';
import { AISection } from '@/components/landing/AISection';
import { WhySection } from '@/components/landing/WhySection';
import { CTA } from '@/components/landing/CTA';
import { Footer } from '@/components/landing/Footer';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-charcoal text-ink">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <PersonalFinance />
        <SalesSection />
        <AISection />
        <WhySection />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
