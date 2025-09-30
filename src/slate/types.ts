import type { BaseEditor } from 'slate';
import { ReactEditor } from 'slate-react';
import { HistoryEditor } from 'slate-history';

export interface ParagraphElement {
  type: 'paragraph';
  children: CustomText[];
}

export interface BulletedListElement {
  type: 'bulleted-list';
  children: ListItemElement[];
}

export interface CheckListElement {
  type: 'check-list';
  children: CheckListItemElement[];
}

export interface ListItemElement {
  type: 'list-item';
  children: CustomText[];
}

export interface ImageElement {
  type: 'image';
  url: string;
  alt?: string;
  children: CustomText[];
}

export interface CheckListItemElement {
  type: 'check-list-item';
  checked: boolean;
  children: CustomText[];
}

export type CustomElement =
  | ParagraphElement
  | BulletedListElement
  | CheckListElement
  | ListItemElement
  | CheckListItemElement
  | ImageElement;

export type CustomElementType = CustomElement['type'];

export interface CustomText {
  text: string;
}

export type CustomEditor = BaseEditor &
  ReactEditor &
  HistoryEditor & {
    nodeToDecorations?: Map<Element, Range[]>;
  };

declare module 'slate' {
  interface CustomTypes {
    Editor: CustomEditor;
    Element: CustomElement;
    Text: CustomText;
  }
}
