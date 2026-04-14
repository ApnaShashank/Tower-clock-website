import { GlobalStyles } from '@/components/GlobalStyles';
import { HeroSection } from '@/components/HeroSection';
import { CityOverview } from '@/components/CityOverview';
import { TowerHistory } from '@/components/TowerHistory';
import { InteractiveTower } from '@/components/InteractiveTower';
import { LightShadow } from '@/components/LightShadow';
import { TownLife } from '@/components/TownLife';
import { WeatherTime } from '@/components/WeatherTime';
import { ArtShowcase } from '@/components/ArtShowcase';
import { Comparison } from '@/components/Comparison';
import { FinalExperience } from '@/components/FinalExperience';

export default function Home() {
  return (
    <>
      <GlobalStyles />
      <div className="grain-overlay" />
      
      <main className="w-full bg-[var(--cream)]">
        <HeroSection />
        <CityOverview />
        <TowerHistory />
        <InteractiveTower />
        <LightShadow />
        <TownLife />
        <WeatherTime />
        <ArtShowcase />
        <Comparison />
        <FinalExperience />
      </main>
    </>
  );
}
