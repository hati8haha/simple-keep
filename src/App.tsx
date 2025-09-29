import { useState, useRef } from 'react';
import { NoteCreator } from '@/components/NoteCreator';
import { NoteCard } from '@/components/NoteCard';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogOverlay,
  DialogClose,
} from '@/components/ui/dialog';
import { Card, CardContent } from '@/components/ui/card';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
// import { RichContentEditor } from '@/components/RichEditor/RichContentEditor';
import type { Note } from './type';
import { useNotes } from './hooks';
import type { Descendant } from 'slate';
import { SlateEditor } from './components/editor/SlateEditor';

export default function App() {
  const { notes, addNote, updateNote, deleteNote, isLoaded } = useNotes();
  const [activeNote, setActiveNote] = useState<Note | null>(null);
  const [editedContent, setEditedContent] = useState<Descendant[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  const openNoteEditor = (note: Note) => {
    setActiveNote(note);
    setEditedContent(note.content);
  };

  const handleNoteDelete = (id: string) => {
    deleteNote(id);
    // Close the editor if the deleted note is currently active
    if (activeNote?.id === id) {
      setActiveNote(null);
    }
  };

  const handleDialogClose = (isOpen: boolean) => {
    if (!isOpen) {
      if (activeNote) {
        // Check if content has changed by comparing stringified versions
        if (
          JSON.stringify(editedContent) !== JSON.stringify(activeNote.content)
        ) {
          updateNote(activeNote.id, editedContent);
        }
      }
      setActiveNote(null);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main
        ref={containerRef}
        className="flex-grow container mx-auto p-4 md:p-8"
      >
        <div className="max-w-xl mx-auto mb-8 md:mb-12">
          <NoteCreator onAddNote={addNote} />
        </div>

        {isLoaded && (
          <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 xl:columns-5 gap-4 space-y-4">
            {notes.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                onClick={() => openNoteEditor(note)}
                onDelete={handleNoteDelete}
                isSelected={activeNote?.id === note.id}
              />
            ))}
          </div>
        )}
      </main>
      <Footer />

      <AnimatePresence>
        {activeNote && (
          <Dialog open={!!activeNote} onOpenChange={handleDialogClose}>
            <DialogOverlay />
            <DialogContent
              showCloseButton={false}
              className="p-0 bg-transparent border-none shadow-none flex items-center justify-center"
            >
              <motion.div
                layoutId={`note-card-${activeNote.id}`}
                className="w-full sm:max-w-xl relative"
              >
                <Card className="shadow-2xl border-2 border-primary/10 w-full">
                  <DialogTitle className="sr-only">Edit Note</DialogTitle>
                  <CardContent className="overflow-y-scroll ">
                    <SlateEditor
                      value={editedContent}
                      onChange={setEditedContent}
                    />
                  </CardContent>
                </Card>
                <DialogClose asChild>
                  <motion.button
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      transition: { delay: 0.3 },
                    }}
                    exit={{
                      opacity: 0,
                      scale: 0.5,
                      transition: { duration: 0.1 },
                    }}
                    className="absolute -top-3 -right-3 rounded-full bg-primary text-primary-foreground p-1 shadow-lg hover:bg-primary/90"
                  >
                    <X className="h-4 w-4" />
                    <span className="sr-only">Close</span>
                  </motion.button>
                </DialogClose>
              </motion.div>
            </DialogContent>
          </Dialog>
        )}
      </AnimatePresence>
    </div>
  );
}
