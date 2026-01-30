interface NavigationProps {
  onManhwaClick: () => void;
}

export function Navigation({ onManhwaClick }: NavigationProps) {
  const handleNavClick = (item: string) => {
    if (item === 'Home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (item === 'Series') {
      const countdownSection = document.getElementById('countdown');
      if (countdownSection) {
        countdownSection.scrollIntoView({ behavior: 'smooth' });
      }
    } else if (item === 'Manhwa') {
      onManhwaClick();
    }
  };

  const navItems = ['Home', 'Series', 'Manhwa'];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="text-white text-xl font-bold tracking-wider">
            ASTRAL SYNC
          </div>

          <ul className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <li key={item}>
                <button 
                  onClick={() => handleNavClick(item)}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  {item}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}