import { OccasionSection } from "@/components/home/OccasionSection";
import Dresses from "@/components/home/Dresses";
import { FeaturesSection } from "@/components/home/FeaturesSection";
import { HeroBanner } from "@/components/home/HeroBanner";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { TrendingSection } from "@/components/home/TrendingSection";
import { Footer } from "@/components/home/Footer";
import Navbar from "@/components/navigation/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroBanner />
        <Dresses />
        <OccasionSection />
        <TrendingSection />
        <FeaturesSection />
        <TestimonialsSection />
        <NewsletterSection />
      </main>
      <Footer />
    </>
  );
}
