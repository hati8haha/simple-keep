import { Editor, Transforms, Element } from 'slate';

const SlateUtils = {
  isBlockActive(editor: Editor, format: string) {
    const [match] = Editor.nodes(editor, {
      match: (n) =>
        !Editor.isEditor(n) && Element.isElement(n) && n.type === format,
    });
    return !!match;
  },
  setBlockType(editor: Editor, format: string) {
    Transforms.unwrapNodes(editor, {
      match: (n) =>
        Element.isElement(n) &&
        ['bulleted-list', 'numbered-list'].includes(n.type),
      split: true,
    });

    switch (format) {
      case 'paragraph':
        Transforms.setNodes(editor, { type: 'paragraph' });
        break;

      case 'bulleted-list':
        Transforms.setNodes(editor, { type: 'list-item' });
        Transforms.wrapNodes(editor, { type: 'bulleted-list', children: [] });
        break;

      case 'check-list-item':
        Transforms.setNodes(editor, {
          type: 'check-list-item',
          checked: false,
        });
        break;

      case 'list-item':
        Transforms.setNodes(editor, { type: 'list-item' });
        Transforms.wrapNodes(editor, { type: 'bulleted-list', children: [] });
        break;

      default:
        Transforms.setNodes(editor, { type: 'paragraph' });
        break;
    }
  },
  getCurrentBlockType(editor: Editor) {
    if (!editor.selection) return null; // No selection, nothing to check

    // Find the block node at the current selection
    const [match] = Editor.nodes(editor, {
      match: (n) => Element.isElement(n) && Editor.isBlock(editor, n),
    });

    if (match) {
      console.log('match:', match);
      const [node] = match;

      return node.type;
    }

    return null;
  },
};

export default SlateUtils;
