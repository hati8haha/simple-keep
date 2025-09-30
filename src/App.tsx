import { useState, useRef, useCallback } from 'react';
import { AnimatePresence } from 'motion/react';
import type { Descendant } from 'slate';

import { NoteCreator } from '@/components/NoteCreator';
import { NoteCard } from '@/components/NoteCard';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { NoteEditorDialog } from './components/NoteEditorDialog';

import { useNotes } from './hooks';
import type { Note } from './type';

export default function App() {
  const { notes, addNote, updateNote, deleteNote, isLoaded } = useNotes();
  const [activeNote, setActiveNote] = useState<Note | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleOpenNoteEditor = useCallback((note: Note) => {
    setActiveNote(note);
  }, []);

  const handleNoteDelete = useCallback(
    (id: string) => {
      deleteNote(id);
      if (activeNote?.id === id) {
        setActiveNote(null);
      }
    },
    [activeNote?.id, deleteNote]
  );

  const handleSaveNote = useCallback(
    (noteId: string, content: Descendant[]) => {
      updateNote(noteId, content);
      setActiveNote(null);
    },
    [updateNote]
  );

  const handleCloseEditor = useCallback(() => {
    setActiveNote(null);
  }, []);

  const isNoteSelected = useCallback(
    (noteId: string) => {
      return activeNote?.id === noteId;
    },
    [activeNote?.id]
  );

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main
        ref={containerRef}
        className="flex-grow container mx-auto p-4 md:p-8"
      >
        <section className="max-w-xl mx-auto mb-8 md:mb-12">
          <NoteCreator onAddNote={addNote} />
        </section>

        {isLoaded && (
          <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 xl:columns-5 gap-4 space-y-4">
            {notes.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                onClick={() => handleOpenNoteEditor(note)}
                onDelete={handleNoteDelete}
                isSelected={isNoteSelected(note.id)}
              />
            ))}
          </div>
        )}
      </main>

      <Footer />

      <AnimatePresence>
        {activeNote && (
          <NoteEditorDialog
            note={activeNote}
            onSave={handleSaveNote}
            onClose={handleCloseEditor}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
