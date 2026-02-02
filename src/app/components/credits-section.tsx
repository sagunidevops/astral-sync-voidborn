export function CreditsSection() {
  return (
    <section className="relative py-12 border-t border-purple-900/30">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 text-center">
          <div className="space-y-2">
            <p className="text-sm text-gray-500 uppercase tracking-wider">Author</p>
            <p className="text-xl text-purple-300 font-medium">Mokma (목마)</p>
          </div>
          
          <div className="hidden md:block w-px h-12 bg-purple-900/50" />
          
          <div className="space-y-2">
            <p className="text-sm text-gray-500 uppercase tracking-wider">© Copyright</p>
            <p className="text-xl text-purple-300 font-medium">Saguni Studios</p>
            <p className="text-xs text-gray-600 mt-1">All Rights Reserved</p>
          </div>
        </div>
      </div>
    </section>
  );
}