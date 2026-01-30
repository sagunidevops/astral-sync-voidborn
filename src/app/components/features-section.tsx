import { Globe, Users, Zap } from 'lucide-react';

const features = [
  {
    icon: Globe,
    title: 'Dark Fantasy Worldbuilding',
    description: 'Explore realms shaped by ancient Constellations, forbidden domains, and the enigmatic Void.'
  },
  {
    icon: Users,
    title: 'Complex Characters',
    description: 'Follow Yuto and the league around him as trauma, ambition, and destiny collide.'
  },
  {
    icon: Zap,
    title: 'High-Stakes Story',
    description: 'Every choice has a price. The Void rewards, tests, and punishes in equal measure.'
  }
];

export function FeaturesSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 text-white">
          <h2 className="text-4xl font-bold mb-4">Why You'll Love Voidborn</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A story forged in the Void, for readers who love deep worlds and high stakes.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div 
                key={index}
                className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-8 hover:bg-gray-800/50 transition-colors"
              >
                <div className="w-12 h-12 bg-purple-600/20 rounded-lg flex items-center justify-center mb-6">
                  <Icon className="w-6 h-6 text-purple-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
