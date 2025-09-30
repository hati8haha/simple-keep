import { useState, useEffect, useCallback } from 'react';
import { motion, type HTMLMotionProps } from 'motion/react';
import { X } from 'lucide-react';
import type { Descendant } from 'slate';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogOverlay,
  DialogClose,
  DialogDescription,
} from '@/components/ui/dialog';
import { Card, CardContent } from '@/components/ui/card';
import { SlateEditor } from './editor/SlateEditor';
import type { Note } from '../type';
import useNoteEditor from '@/hooks/useNoteEditor';

interface NoteEditorDialogProps {
  note: Note;
  onSave: (noteId: string, content: Descendant[]) => void;
  onClose: () => void;
}

export function NoteEditorDialog({
  note,
  onSave,
  onClose,
}: NoteEditorDialogProps) {
  const editor = useNoteEditor();
  const [editedContent, setEditedContent] = useState<Descendant[]>(
    note.content
  );
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  // Reset edited content when note changes
  useEffect(() => {
    setEditedContent(note.content);
    setHasUnsavedChanges(false);
  }, [note.id, note.content]);

  const handleContentChange = useCallback((content: Descendant[]) => {
    setEditedContent(content);
    setHasUnsavedChanges(true);
  }, []);

  const handleClose = useCallback(
    (isOpen: boolean) => {
      if (!isOpen) {
        if (hasUnsavedChanges) {
          const contentChanged =
            JSON.stringify(editedContent) !== JSON.stringify(note.content);
          if (contentChanged) {
            onSave(note.id, editedContent);
          }
        }
        onClose();
      }
    },
    [hasUnsavedChanges, editedContent, note.content, note.id, onSave, onClose]
  );

  return (
    <Dialog open={true} onOpenChange={handleClose}>
      <DialogOverlay />
      <DialogContent
        showCloseButton={false}
        className="p-0 bg-transparent border-none shadow-none flex items-center justify-center"
      >
        <motion.div
          layoutId={`note-card-${note.id}`}
          className="w-full sm:max-w-xl relative"
        >
          <Card className="shadow-2xl border-2 border-primary/10 w-full">
            <DialogTitle className="sr-only">Edit Note</DialogTitle>
            <DialogDescription className="sr-only">
              Edit your note content. Changes will be saved automatically when
              you close the dialog.
            </DialogDescription>
            <CardContent className="overflow-y-scroll">
              <SlateEditor
                editor={editor}
                value={editedContent}
                onChange={handleContentChange}
              />
            </CardContent>
          </Card>

          <DialogClose asChild>
            <CloseButton onClick={onClose} />
          </DialogClose>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
}

function CloseButton(props: HTMLMotionProps<'button'>) {
  return (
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
      aria-label="Close note editor"
      {...props}
    >
      <X className="h-4 w-4" />
      <span className="sr-only">Close</span>
    </motion.button>
  );
}
