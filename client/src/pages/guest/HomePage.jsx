import HeroSection from '../../components/home/HeroSection';
import StoryIntro from '../../components/home/StoryIntro';
import StaySection from '../../components/home/StaySection';
import DineSection from '../../components/home/DineSection';
import DiscoverSection from '../../components/home/DiscoverSection';
import ExperienceSection from '../../components/home/ExperienceSection';
import SocialGalleryGrid from '../../components/home/SocialGalleryGrid';

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <StoryIntro />
      <StaySection />
      <DineSection />
      <DiscoverSection />
      <ExperienceSection />
      <SocialGalleryGrid />
    </div>
  );
}