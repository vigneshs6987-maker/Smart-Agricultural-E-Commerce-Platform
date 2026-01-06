import Hero from '@/components/home/Hero';
import FeaturedProductsSection from '@/components/home/FeaturedProductsSection';
import HowItWorksSection from '@/components/home/HowItWorksSection';
import AboutSection from '@/components/home/AboutSection';
import ContactSection from '@/components/home/ContactSection';
import SubscriptionsSection from '@/components/home/SubscriptionsSection';

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Hero />
      <FeaturedProductsSection />
      <HowItWorksSection />
      <AboutSection />
      <ContactSection />
      <SubscriptionsSection />
    </div>
  );
};

export default Home;








