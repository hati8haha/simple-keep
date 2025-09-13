import { useState, useEffect, useRef } from 'react';
import { NoteCreator } from '@/components/NoteCreator';
import { NoteCard } from '@/components/NoteCard';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Dialog, DialogContent, DialogTitle, DialogOverlay, DialogClose } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import type { Note } from './type';

export default function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [activeNote, setActiveNote] = useState<Note | null>(null);
  const [editedContent, setEditedContent] = useState('');
  const [isMounted, setIsMounted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsMounted(true);
    const savedNotes = localStorage.getItem('notes');
    if (savedNotes) {
      setNotes(JSON.parse(savedNotes));
    } else {
      setNotes([
        { id: '1', content: 'Welcome to Simple Keeps! 👋\n\nThis is a simple note-taking app.' }
      ]);
    }
  }, []);

  useEffect(() => {
    if (isMounted) {
      localStorage.setItem('notes', JSON.stringify(notes));
    }
  }, [notes, isMounted]);

  const addNote = (content: string) => {
    if (!content.trim()) return;
    const newNote: Note = {
      id: new Date().toISOString(),
      content,
    };
    setNotes([newNote, ...notes]);
  };

  const updateNote = (id: string, newContent: string) => {
    setNotes(notes.map(note => (note.id === id ? { ...note, content: newContent } : note)));
  };

  const openNoteEditor = (note: Note) => {
    setActiveNote(note);
    setEditedContent(note.content);
  };

  const handleDialogClose = (isOpen: boolean) => {
    if (!isOpen) {
      if (activeNote) {
        if (editedContent !== activeNote.content) {
          updateNote(activeNote.id, editedContent);
        }
      }
      setActiveNote(null);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main ref={containerRef} className="flex-grow container mx-auto p-4 md:p-8">
        <div className="max-w-xl mx-auto mb-8 md:mb-12">
          <NoteCreator onAddNote={addNote} />
        </div>

        {isMounted && (
          <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 xl:columns-5 gap-4 space-y-4">
            {notes.map(note => (
              <NoteCard key={note.id} note={note} onClick={() => openNoteEditor(note)} isSelected={activeNote?.id === note.id} />
            ))}
          </div>
        )}
      </main>
      <Footer />

      <AnimatePresence>
        {activeNote && (
          <Dialog open={!!activeNote} onOpenChange={handleDialogClose}>
            <DialogOverlay />
            <DialogContent showCloseButton={false} className="p-0 bg-transparent border-none shadow-none flex items-center justify-center">
              <motion.div layoutId={`note-card-${activeNote.id}`} className="w-full sm:max-w-xl relative">
                <Card className="shadow-2xl border-2 border-primary/10 w-full">
                  <DialogTitle className="sr-only">Edit Note</DialogTitle>
                  <CardContent className="p-0">
                    <Textarea
                      name='note-editor'
                      value={editedContent}
                      onChange={e => setEditedContent(e.target.value)}
                      className="w-full h-72 text-base p-6 border-0 focus-visible:ring-0 focus-visible:ring-offset-0 resize-none bg-card text-card-foreground shadow-none"
                      placeholder="Your note..."
                    />
                  </CardContent>
                </Card>
                <DialogClose asChild>
                  <motion.button
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1, transition: { delay: 0.3 } }}
                    exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.1 } }}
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
