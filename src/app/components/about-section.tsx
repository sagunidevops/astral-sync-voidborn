import { ChevronLeft, ChevronRight } from 'lucide-react';
// Figma Make exports assets with a custom "figma:asset" resolver.
// For a normal Vite deployment, import the file from /src/assets instead.
import aboutImage from '@/assets/d554f8bdd813971d0dccf0b727faa903ffd8b04e.png';

export function AboutSection() {
  return (
    <section className="relative py-20">
      <button 
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 text-white/70 hover:text-white transition-colors"
        aria-label="Previous"
      >
        <ChevronLeft className="w-8 h-8" />
      </button>
      
      <button 
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 text-white/70 hover:text-white transition-colors"
        aria-label="Next"
      >
        <ChevronRight className="w-8 h-8" />
      </button>

      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <img 
                src={aboutImage}
                alt="What is Voidborn?"
                className="w-full rounded-lg shadow-xl"
              />
            </div>

            <div className="text-white space-y-4">
              <h2 className="text-3xl font-bold">What is Voidborn?</h2>
              <p className="text-gray-300 leading-relaxed">
                Voidborn is a dark fantasy webnovel about cosmic forces, broken worlds, and a 
                boy chosen by the Void. Follow Yuto as he rises against the Constellations and 
                rewrites the rules of fate.
              </p>
              <p className="text-sm text-purple-400">
                Dark fantasy • Cosmic myth • Psychological drama
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
