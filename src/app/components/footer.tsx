import { BookOpen, Globe, MessageSquare } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-black/50 border-t border-white/10 py-12">
      <div className="container mx-auto px-4 text-center">
        <div className="text-white text-xl font-bold mb-6 tracking-wider">
          VOIDBORN
        </div>

        <div className="flex justify-center gap-6 mb-6">
          <a 
            href="#" 
            className="text-gray-400 hover:text-purple-400 transition-colors"
            aria-label="Naver Series"
          >
            <BookOpen className="w-5 h-5" />
          </a>
          <a 
            href="#" 
            className="text-gray-400 hover:text-purple-400 transition-colors"
            aria-label="Naver Café"
          >
            <Globe className="w-5 h-5" />
          </a>
          <a 
            href="#" 
            className="text-gray-400 hover:text-purple-400 transition-colors"
            aria-label="X (Twitter)"
          >
            <svg 
              className="w-5 h-5" 
              fill="currentColor" 
              viewBox="0 0 24 24"
            >
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
          </a>
          <a 
            href="#" 
            className="text-gray-400 hover:text-purple-400 transition-colors"
            aria-label="KakaoTalk Open Chat"
          >
            <MessageSquare className="w-5 h-5" />
          </a>
        </div>

        <p className="text-gray-500 text-sm">
          © Saguni Studios 2025 · All rights reserved
        </p>
      </div>
    </footer>
  );
}