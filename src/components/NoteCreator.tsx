'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { RichContentEditor } from '@/components/RichEditor/RichContentEditor';
import type { ContentItem } from '@/type';

type NoteCreatorProps = {
  onAddNote: (content: ContentItem[]) => void;
};

export function NoteCreator({ onAddNote }: NoteCreatorProps) {
  const [content, setContent] = useState<ContentItem[]>([{ type: 'paragraph', text: '' }]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Check if there's any actual content
    const hasContent = content.some(item => {
      if (item.type === 'paragraph') return item.text.trim();
      if (item.type === 'unordered-list') return item.items.some(i => i.trim());
      if (item.type === 'checkbox-list') return item.items.some(i => i.text.trim());
      return false;
    });
    
    if (!hasContent) return;
    
    onAddNote(content);
    setContent([{ type: 'paragraph', text: '' }]);
  };

  return (
    <Card className="shadow-lg py-3">
      <CardContent className="p-2 sm:p-4">
        <form onSubmit={handleSubmit} className="space-y-4">
          <RichContentEditor
            initialContent={content}
            onChange={setContent}
            className="w-full min-h-[60px] border-none focus-visible:ring-0 resize-none p-2 text-base bg-transparent shadow-none"
          />
          <div className="flex justify-end">
            <Button type="submit">Add Note</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
