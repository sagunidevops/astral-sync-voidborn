import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/app/components/ui/dialog';

interface InfoDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function InfoDialog({ open, onOpenChange }: InfoDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-gray-900 border-purple-600/50 text-white">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-purple-400">Release Information</DialogTitle>
          <DialogDescription className="text-gray-300 text-base pt-4 space-y-3">
            <p>
              In April 2026, we will launch as a webnovel on Naver Series.
            </p>
            <p>
              The Manhwa release will follow in 2026.
            </p>
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}
