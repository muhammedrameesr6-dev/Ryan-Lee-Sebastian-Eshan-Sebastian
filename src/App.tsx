import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { InvitationMessageSection } from './components/InvitationMessageSection';
import { CountdownSection } from './components/CountdownSection';
import { ChurchCeremonySection, ReceptionSection } from './components/EventCards';
import { RsvpSection } from './components/RsvpSection';
import { ClosingSection } from './components/ClosingSection';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#493A2A] flex flex-col">
        <Navbar />
        <main className="flex-1">
          {/* 1. Hero / Opening Invitation */}
          <HeroSection />
          {/* 2. Invitation Message */}
          <InvitationMessageSection />
          {/* 3. Event Date and Countdown */}
          <CountdownSection />
          {/* 4. Church Ceremony */}
          <ChurchCeremonySection />
          {/* 5. Reception */}
          <ReceptionSection />
          {/* 6. RSVP */}
          <RsvpSection />
        </main>
        {/* 7. Closing Message */}
        <ClosingSection />
      </div>
    </MotionConfig>
  );
}

export default App;
