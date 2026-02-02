import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/app/components/ui/dialog';

interface GameDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function GameDialog({ open, onOpenChange }: GameDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-gradient-to-br from-gray-900 to-black border-purple-900/50 text-white max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-purple-300">
            A.S.C
          </DialogTitle>
          <DialogDescription asChild>
            <div className="space-y-4 py-4">
              <p className="text-gray-300 text-lg">
                A.S.C is currently in development.
              </p>
              
              <p className="text-gray-400 text-sm">
                This multiplatform game will immerse you deeper into the Astral Sync universe. 
                Stay tuned for updates on this ambitious project.
              </p>
            </div>
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}