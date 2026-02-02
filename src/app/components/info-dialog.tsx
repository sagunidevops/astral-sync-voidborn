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
          <DialogTitle className="text-2xl font-bold text-purple-400">The Awakening</DialogTitle>
          <DialogDescription asChild>
            <div className="text-gray-300 text-base pt-4 space-y-4">
              <p>
                In 2026, the void will open its gates. Our story begins as a Web Novel, bringing you into a world where darkness meets destiny.
              </p>
              <p>
                Shortly after, witness the tale unfold in Webtoon form, where the void comes alive through art and narrative.
              </p>
              <p className="text-purple-300 text-sm pt-2">
                Join us on this journey into the unknown...
              </p>
            </div>
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}