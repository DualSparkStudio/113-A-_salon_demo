import Hero from '../components/sections/Hero';
import Services from '../components/sections/Services';
import About from '../components/sections/About';
import BeforeAfterSlider from '../components/features/BeforeAfterSlider';
import Gallery from '../components/sections/Gallery';
import AIStylistRecommendation from '../components/features/AIStylistRecommendation';
import Testimonials from '../components/sections/Testimonials';
import OfferBanner from '../components/sections/OfferBanner';
import MembershipPlans from '../components/features/MembershipPlans';
import Products from '../components/features/Products';
import InstagramReels from '../components/features/InstagramReels';
import BranchesMap from '../components/features/BranchesMap';
import Booking from '../components/sections/Booking';

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <About />
      <BeforeAfterSlider />
      <Gallery />
      <AIStylistRecommendation />
      <Testimonials />
      <OfferBanner />
      <MembershipPlans />
      <Products />
      <InstagramReels />
      <BranchesMap />
      <Booking />
    </>
  );
}
