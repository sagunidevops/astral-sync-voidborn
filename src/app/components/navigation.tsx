interface NavigationProps {
  onManhwaClick: () => void;
  onGameClick: () => void;
}

export function Navigation({ onManhwaClick, onGameClick }: NavigationProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-end h-16 gap-8">
          <ul className="flex items-center gap-6">
            <li>
              <button 
                onClick={onManhwaClick}
                className="text-gray-300 hover:text-white transition-colors"
              >
                Manhwa
              </button>
            </li>
            <li>
              <button 
                onClick={onGameClick}
                className="text-gray-300 hover:text-white transition-colors"
              >
                Game
              </button>
            </li>
          </ul>
          
          <a 
            href="https://saguni.studio" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-purple-400 hover:text-purple-300 transition-colors font-medium"
          >
            Saguni
          </a>
        </div>
      </div>
    </nav>
  );
}