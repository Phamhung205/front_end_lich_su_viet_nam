import Hero from './sections/Hero';
import PeriodsSection from './sections/PeriodsSection';
import TimelineSection from './sections/TimelineSection';
import FiguresSection from './sections/FiguresSection';
import MuseumSection from './sections/MuseumSection';
import MapSection from './sections/MapSection';
import LearningSection from './sections/LearningSection';
import AiSection from './sections/AiSection';

export default function HomePage() {
  return (
    <>
      <Hero />
      <PeriodsSection />
      <TimelineSection />
      <FiguresSection />
      <MuseumSection />
      <MapSection />
      <LearningSection />
      <AiSection />
    </>
  );
}
