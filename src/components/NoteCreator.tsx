'use client';

import { useState } from 'react';
import { Editor, Transforms } from 'slate';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { SlateEditor } from './editor/SlateEditor';
import type { Descendant } from 'slate';
import useNoteEditor from '@/hooks/useNoteEditor';

type NoteCreatorProps = {
  onAddNote: (content: Descendant[]) => void;
};

const initialValue: Descendant[] = [
  {
    type: 'paragraph',
    children: [{ text: 'Start writing...' }],
  },
];

export function NoteCreator({ onAddNote }: NoteCreatorProps) {
  const [value, setValue] = useState<Descendant[]>(initialValue);
  const editor = useNoteEditor();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    onAddNote(value);

    // Reset the editor
    Transforms.delete(editor, {
      at: {
        anchor: Editor.start(editor, []),
        focus: Editor.end(editor, []),
      },
    });
    Transforms.insertNodes(editor, initialValue);
    Transforms.select(editor, Editor.start(editor, []));
    editor.history = { undos: [], redos: [] };

    setValue(initialValue);
  };

  return (
    <Card className="shadow-lg py-3">
      <CardContent className="p-2 sm:p-4">
        <form onSubmit={handleSubmit} className="space-y-4">
          <SlateEditor editor={editor} value={value} onChange={setValue} />

          <div className="flex justify-end">
            <Button type="submit">Add Note</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
