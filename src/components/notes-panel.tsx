'use client';

import { useNotes } from '@/hooks/use-notes';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { useToast } from '@/hooks/use-toast';

interface NotesPanelProps {
  bookId: string;
}

export function NotesPanel({ bookId }: NotesPanelProps) {
  const { note, setNote, isLoaded } = useNotes(bookId);
  const { toast } = useToast();

  const handleSave = () => {
    // The hook already saves on change, but this provides explicit user feedback.
    toast({
        title: 'Note Saved!',
        description: 'Your notes have been successfully saved locally.',
    })
  };

  if (!isLoaded) {
    return (
        <div className="sticky top-24 space-y-4 rounded-lg border p-4">
            <div className="h-6 w-1/3 rounded bg-muted animate-pulse"></div>
            <div className="h-40 w-full rounded bg-muted animate-pulse"></div>
            <div className="h-10 w-full rounded bg-muted animate-pulse"></div>
        </div>
    )
  }

  return (
    <div className="sticky top-24 space-y-4 rounded-lg border bg-card p-4 shadow">
      <Label htmlFor="notes" className="text-lg font-semibold">
        My Notes
      </Label>
      <Textarea
        id="notes"
        placeholder="Jot down important points here..."
        className="min-h-[300px] resize-none"
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />
      <Button onClick={handleSave} className="w-full">
        Save Note
      </Button>
    </div>
  );
}
