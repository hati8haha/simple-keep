import type { CustomEditor, CustomElement } from '../types';

const withImages = (editor: CustomEditor) => {
  const { isVoid } = editor;

  editor.isVoid = (element) => {
    return (element as CustomElement).type === 'image' ? true : isVoid(element);
  };

  return editor;
};

export default withImages;
