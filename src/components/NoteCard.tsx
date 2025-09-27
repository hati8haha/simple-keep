import { Card, CardContent } from '@/components/ui/card';
import { RichContentRenderer } from '@/components/RichEditor/RichContentRenderer';
import { motion } from 'motion/react';
import { Trash2 } from 'lucide-react';
import type { Note } from '../type';

type NoteCardProps = {
  note: Note;
  onClick: () => void;
  onDelete: (id: string) => void;
  isSelected: boolean;
};

export function NoteCard({ note, onClick, onDelete, isSelected }: NoteCardProps) {
  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent triggering the card click
    onDelete(note.id);
  };

  return (
    <motion.div layoutId={`note-card-${note.id}`} className="break-inside-avoid">
      <Card
        onClick={onClick}
        className={`cursor-pointer hover:shadow-xl transition-shadow duration-300 ease-in-out flex flex-col group ${isSelected ? 'opacity-0' : 'opacity-100'}`}
      >
        <div className="relative">
          <CardContent className="p-4 overflow-hidden flex-grow">
            <div className="text-card-foreground">
              <RichContentRenderer 
                content={note.content} 
                className="line-clamp-6" 
              />
            </div>
          </CardContent>
          <button
            onClick={handleDelete}
            className="absolute -top-2 right-2 rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10 cursor-pointer"
            aria-label="Delete note"

          >
            <Trash2 className="h-4 w-4 text-red-400 hover:text-red-600 transition-colors duration-200" />
          </button>
        </div>
      </Card>
    </motion.div>
  );
}
