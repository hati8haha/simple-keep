import type { BaseEditor } from 'slate';
import type { ReactEditor } from 'slate-react';
import type { CustomElement } from '../types';

const withImages = (editor: BaseEditor & ReactEditor) => {
  const { isVoid } = editor;

  editor.isVoid = (element) => {
    return (element as CustomElement).type === 'image' ? true : isVoid(element);
  };

  return editor;
};

export default withImages;
