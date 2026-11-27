import HeroSection from '../components/home/HeroSection';
import QuickActionsSection from '../components/home/QuickActionsSection';
import AboutSection from '../components/home/AboutSection';
import TodaysPoojaSection from '../components/home/TodaysPoojaSection';
import FestivalsSection from '../components/home/FestivalsSection';
import PoojaSevaSection from '../components/home/PoojaSevaSection';
import GallerySection from '../components/home/GallerySection';
import AnnouncementsSection from '../components/home/AnnouncementsSection';
import DonationCtaSection from '../components/home/DonationCtaSection';
import LocationSection from '../components/home/LocationSection';

export default function Home() {
  return (
    <>
      <HeroSection />
      <QuickActionsSection />
      <AboutSection />
      <TodaysPoojaSection />
      <FestivalsSection />
      <PoojaSevaSection />
      <GallerySection />
      <AnnouncementsSection />
      <DonationCtaSection />
      <LocationSection />
    </>
  );
}
