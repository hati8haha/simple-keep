import type { Descendant } from 'slate';

export type ContentType = 'paragraph' | 'unordered-list' | 'checkbox-list';

interface ContentBase {
  type: ContentType;
}

interface ParagraphContent extends ContentBase {
  type: 'paragraph';
  text: string;
}

interface UnorderedListContent extends ContentBase {
  type: 'unordered-list';
  items: string[];
}

interface CheckboxListContent extends ContentBase {
  type: 'checkbox-list';
  items: CheckboxItem[];
}

export interface CheckboxItem {
  text: string;
  checked: boolean;
}

export type ContentItem =
  | ParagraphContent
  | UnorderedListContent
  | CheckboxListContent;

export interface Note {
  id: string;
  content: Descendant[];
}
