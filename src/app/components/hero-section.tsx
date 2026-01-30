import { Button } from '@/app/components/ui/button';
// Figma Make exports assets with a custom "figma:asset" resolver.
// For a normal Vite deployment, import the file from /src/assets instead.
import heroImage from '@/assets/0711f83567e5bc7e0a0660cfae9e9676c2bce46a.png';

interface HeroSectionProps {
  onLearnMoreClick: () => void;
}

export function HeroSection({ onLearnMoreClick }: HeroSectionProps) {
  return (
    <section className="relative py-12 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <img 
              src={heroImage}
              alt="Voidborn: Astral Sync"
              className="w-full rounded-lg shadow-[0_0_30px_rgba(255,255,255,0.3)]"
            />
          </div>

          <div className="text-white space-y-6">
            <h1 className="text-5xl lg:text-6xl font-bold">VOIDBORN: ASTRAL SYNC</h1>
            <p className="text-lg text-gray-300">Season 1 • Awakening Soon</p>
            <Button 
              onClick={onLearnMoreClick}
              className="bg-purple-600 hover:bg-purple-700 px-8 py-3 text-lg rounded-lg"
            >
              Learn More
            </Button>
            <p className="text-sm text-gray-400">Author: Mogma (목마).</p>
          </div>
        </div>
      </div>
    </section>
  );
}