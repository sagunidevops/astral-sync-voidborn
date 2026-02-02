import { useState, useEffect } from 'react';
import { Navigation } from '@/app/components/navigation';
import { HeroSection } from '@/app/components/hero-section';
import { CreditsSection } from '@/app/components/credits-section';
import { Footer } from '@/app/components/footer';
import { InfoDialog } from '@/app/components/info-dialog';
import { GameDialog } from '@/app/components/game-dialog';

export default function App() {
  const [isInfoDialogOpen, setIsInfoDialogOpen] = useState(false);
  const [isGameDialogOpen, setIsGameDialogOpen] = useState(false);

  // Set document language and meta description for better SEO
  useEffect(() => {
    document.documentElement.lang = 'de';
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-black">
      <Navigation 
        onManhwaClick={() => setIsInfoDialogOpen(true)} 
        onGameClick={() => setIsGameDialogOpen(true)}
      />
      
      <main className="pt-16">
        <HeroSection onLearnMoreClick={() => setIsInfoDialogOpen(true)} />
        <CreditsSection />
      </main>

      <Footer />
      
      <InfoDialog open={isInfoDialogOpen} onOpenChange={setIsInfoDialogOpen} />
      <GameDialog open={isGameDialogOpen} onOpenChange={setIsGameDialogOpen} />
    </div>
  );
}