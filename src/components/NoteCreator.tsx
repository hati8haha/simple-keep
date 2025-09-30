'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { SlateEditor } from './editor/SlateEditor';
import type { Descendant } from 'slate';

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    onAddNote(value);
    setValue(initialValue);
  };

  return (
    <Card className="shadow-lg py-3">
      <CardContent className="p-2 sm:p-4">
        <SlateEditor value={value} onChange={setValue} />
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* <RichContentEditor
            initialContent={content}
            onChange={setContent}
            className="w-full min-h-[60px] border-none focus-visible:ring-0 resize-none p-2 text-base bg-transparent shadow-none"
          /> */}
          <div className="flex justify-end">
            <Button type="submit">Add Note</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
