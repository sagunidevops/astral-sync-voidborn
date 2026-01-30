import { useState } from 'react';
import { Navigation } from '@/app/components/navigation';
import { HeroSection } from '@/app/components/hero-section';
import { EnterVoidSection } from '@/app/components/enter-void-section';
import { CountdownSection } from '@/app/components/countdown-section';
import { Footer } from '@/app/components/footer';
import { InfoDialog } from '@/app/components/info-dialog';

export default function App() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-black">
      <Navigation onManhwaClick={() => setIsDialogOpen(true)} />
      
      <main className="pt-16">
        <HeroSection onLearnMoreClick={() => setIsDialogOpen(true)} />
        <EnterVoidSection />
        <CountdownSection />
      </main>

      <Footer />
      
      <InfoDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} />
    </div>
  );
}