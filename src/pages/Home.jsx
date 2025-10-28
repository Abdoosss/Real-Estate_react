import HeroSection from '../components/home/HeroSection';
import FeaturedProperties from '../components/home/FeaturedProperties';
import WhyChooseUs from '../components/home/WhyChooseUs';
import Testimonials from '../components/home/Testimonials';
import ContactSection from '../components/home/ContactSection';

const Home = () => {
  return (
    <div>
      <HeroSection />
      <FeaturedProperties />
      <WhyChooseUs />
      <Testimonials />
      <ContactSection />
    </div>
  );
};

export default Home;