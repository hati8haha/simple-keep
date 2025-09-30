'use client';

import { useState } from 'react';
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
  const [editorKey, setEditorKey] = useState(Date.now());
  const editor = useNoteEditor();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    onAddNote(value);

    // Reset the editor
    setValue(initialValue);
    editor.history = { undos: [], redos: [] };
    editor.selection = {
      anchor: { path: [0, 0], offset: 0 },
      focus: { path: [0, 0], offset: 0 },
    };
    setEditorKey(Date.now());
  };

  return (
    <Card className="shadow-lg py-3">
      <CardContent className="p-2 sm:p-4">
        <form onSubmit={handleSubmit} className="space-y-4">
          <SlateEditor
            editor={editor}
            value={value}
            onChange={setValue}
            editorKey={editorKey}
          />

          <div className="flex justify-end">
            <Button type="submit">Add Note</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
