import { MotionConfig } from 'framer-motion';
import { useAutoScroll } from './hooks/useAutoScroll';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { InvitationMessageSection } from './components/InvitationMessageSection';
import { CountdownSection } from './components/CountdownSection';
import { EventLocationsSection } from './components/EventCards';
import { ClosingSection } from './components/ClosingSection';

export function App() {
  useAutoScroll({ speedPxPerSec: 36, inactivityDelayMs: 3000 });

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#493A2A] flex flex-col">
        <Navbar />
        <main className="flex-1">
          {/* 1. Hero / Opening Invitation */}
          <HeroSection />
          {/* 2. Invitation Message */}
          <InvitationMessageSection />
          {/* 3. Event Date & Schedule */}
          <CountdownSection />
          {/* 4 & 5. Church Ceremony & Reception */}
          <EventLocationsSection />
        </main>
        {/* 6. Closing Message */}
        <ClosingSection />
      </div>
    </MotionConfig>
  );
}

export default App;
