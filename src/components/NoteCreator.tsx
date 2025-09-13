'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';

type NoteCreatorProps = {
  onAddNote: (content: string) => void;
};

export function NoteCreator({ onAddNote }: NoteCreatorProps) {
  const [content, setContent] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    onAddNote(content);
    setContent('');
  };

  return (
    <Card className="shadow-lg">
      <CardContent className="p-2 sm:p-4">
        <form onSubmit={handleSubmit} className="space-y-4">
          <Textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Take a note..."
            className="w-full min-h-[60px] border-none focus-visible:ring-0 resize-none p-2 text-base bg-transparent shadow-none"
          />
          <div className="flex justify-end">
            <Button type="submit" disabled={!content.trim()}>Add Note</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
