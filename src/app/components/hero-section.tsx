import { useState } from 'react';
import { Button } from '@/app/components/ui/button';
// Vite-compatible asset imports (works on GitHub/Vercel)
import heroImage from '@/assets/7c85bc8947ae47a60669b3ae3dd276bca7a129d6.png';
import logoImage from '@/assets/6ec1d06d9964c1f7aa1c8d85d16e807f907df905.png';

interface HeroSectionProps {
  onLearnMoreClick: () => void;
}

interface TimeLeft {
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export function HeroSection({ onLearnMoreClick }: HeroSectionProps) {
  const calculateTimeLeft = (): TimeLeft => {
    // Fixed display: 2 months and 24 days
    return { months: 2, days: 24, hours: 0, minutes: 0, seconds: 0 };
  };

  const [timeLeft] = useState<TimeLeft>(calculateTimeLeft());

  return (
    <section 
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Hero section"
    >
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
        role="img"
        aria-label="VOIDBORN: ASTRAL SYNC Hero Background"
      />
      
      {/* Dark Gradient Overlay - von oben nach unten abdunkelnd */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/70" />
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <div className="space-y-8">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <img 
              src={logoImage} 
              alt="VOIDBORN: ASTRAL SYNC Logo - Dark Fantasy Web Novel und Webtoon"
              className="w-full max-w-xl lg:max-w-2xl drop-shadow-2xl"
            />
          </div>

          <p className="text-xl text-gray-200 drop-shadow-lg">
            Season 1 • Awakening Soon
          </p>

          {/* Countdown Timer */}
          <div className="flex justify-center gap-4 lg:gap-6 pt-2" role="timer" aria-live="off">
            <div className="bg-purple-900/50 backdrop-blur-md border border-purple-500/50 rounded-lg p-4 lg:p-6 min-w-[100px] lg:min-w-[130px] shadow-xl">
              <div className="text-3xl lg:text-4xl font-bold text-purple-300 drop-shadow-lg">
                {timeLeft.months}
              </div>
              <div className="text-xs lg:text-sm text-gray-300 mt-1">Months</div>
            </div>
            <div className="bg-purple-900/50 backdrop-blur-md border border-purple-500/50 rounded-lg p-4 lg:p-6 min-w-[100px] lg:min-w-[130px] shadow-xl">
              <div className="text-3xl lg:text-4xl font-bold text-purple-300 drop-shadow-lg">
                {timeLeft.days}
              </div>
              <div className="text-xs lg:text-sm text-gray-300 mt-1">Days</div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="space-y-4">
            <Button 
              onClick={onLearnMoreClick}
              className="bg-purple-600 hover:bg-purple-700 px-8 py-6 text-lg rounded-lg shadow-xl"
              aria-label="Erfahre mehr über VOIDBORN: ASTRAL SYNC"
            >
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}