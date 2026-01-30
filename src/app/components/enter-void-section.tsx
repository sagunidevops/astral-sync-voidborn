import { Button } from '@/app/components/ui/button';
// Figma Make exports assets with a custom "figma:asset" resolver.
// For a normal Vite deployment, import the file from /src/assets instead.
import voidBgImage from '@/assets/528daf536c87f569d382c6778a397da9db8764c0.png';

export function EnterVoidSection() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${voidBgImage})` }}
      />
      <div className="absolute inset-0 bg-black/50" />
      
      <div className="relative z-10 container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center text-white space-y-6">
          <div className="text-sm uppercase tracking-widest text-purple-400">The Void Awaits</div>
          <h2 className="text-4xl lg:text-5xl font-bold">Enter the Void</h2>
          <div className="flex gap-4 justify-center">
            <Button variant="outline" className="border-yellow-600 text-yellow-600 hover:bg-yellow-600 hover:text-black px-8">
              Chapter 1 - Coming Soon
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}