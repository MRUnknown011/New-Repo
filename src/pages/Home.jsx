import SEO from '../seo/SEO.jsx';
import { buildHomeSchema } from '../seo/structuredData.js';
import Hero from '../components/Hero.jsx';
import FeatureCards from '../components/FeatureCards.jsx';
import UnwindSection from '../components/UnwindSection.jsx';
import { FeaturedMenuPreview } from '../components/Menu.jsx';
import PromoBanner from '../components/PromoBanner.jsx';
import { BranchesPreview } from '../components/Locations.jsx';
import ReviewsPreview from '../components/ReviewsPreview.jsx';

export default function Home() {
  return (
    <>
      <SEO
        title="The Beans Talk | Specialty Café in Baramati & Indapur, Maharashtra"
        description="Good Coffee. Better Vibes. Visit The Beans Talk in Baramati and Indapur (in front of I College), Maharashtra for freshly brewed coffee, tea, cold beverages, snacks, fast food, and desserts."
        path="/"
        image="/images/hero-latte.webp"
        structuredData={buildHomeSchema()}
      />

      <Hero />
      <FeatureCards />
      <UnwindSection />
      <FeaturedMenuPreview />
      <PromoBanner />
      <BranchesPreview />
      <ReviewsPreview />
    </>
  );
}
