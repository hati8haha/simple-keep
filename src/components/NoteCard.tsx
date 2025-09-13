import { Card, CardContent } from '@/components/ui/card';
import { motion } from 'motion/react';
import type { Note } from '../type';

type NoteCardProps = {
  note: Note;
  onClick: () => void;
  isSelected: boolean;
};

export function NoteCard({ note, onClick, isSelected }: NoteCardProps) {
  return (
    <motion.div layoutId={`note-card-${note.id}`} className="break-inside-avoid">
      <Card 
        onClick={onClick}
        className={`cursor-pointer hover:shadow-xl transition-shadow duration-300 ease-in-out flex flex-col group ${isSelected ? 'opacity-0' : 'opacity-100'}`}
      >
        <CardContent className="p-4 overflow-hidden flex-grow">
          <p className="text-base text-card-foreground whitespace-pre-wrap break-words line-clamp-12">
            {note.content}
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
}
