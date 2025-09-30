import { Editor, Transforms, Element } from 'slate';
import type { CustomEditor, CustomElement } from './types';

const SlateUtils = {
  isBlockActive(editor: Editor, format: string) {
    const [match] = Editor.nodes(editor, {
      match: (n) =>
        !Editor.isEditor(n) && Element.isElement(n) && n.type === format,
    });
    return !!match;
  },
  setBlockType(editor: Editor, format: string) {
    if (!editor.selection) return;

    // Prevent converting void elements (images, etc.)
    const voidNodeTypes = ['image']; // Add other void types as needed

    // Get all non-void block nodes in the selection
    const blocks = Array.from(
      Editor.nodes(editor, {
        match: (n) =>
          Element.isElement(n) &&
          Editor.isBlock(editor, n) &&
          !voidNodeTypes.includes(n.type),
      })
    );

    // If no valid blocks found, return early
    if (blocks.length === 0) {
      console.warn('No convertible blocks in selection');
      return;
    }

    // Unwrap any list containers first
    Transforms.unwrapNodes(editor, {
      match: (n) =>
        Element.isElement(n) &&
        ['bulleted-list', 'check-list'].includes(n.type),
      split: true,
    });

    // Apply transformation based on format
    switch (format) {
      case 'paragraph':
        // Convert each block to paragraph
        Transforms.setNodes(
          editor,
          { type: 'paragraph' },
          {
            match: (n) =>
              Element.isElement(n) &&
              Editor.isBlock(editor, n) &&
              !voidNodeTypes.includes(n.type),
          }
        );
        break;

      case 'bulleted-list':
        // Convert each block to list-item
        Transforms.setNodes(
          editor,
          { type: 'list-item' },
          {
            match: (n) =>
              Element.isElement(n) &&
              Editor.isBlock(editor, n) &&
              !voidNodeTypes.includes(n.type),
          }
        );
        // Wrap in bulleted-list container
        Transforms.wrapNodes(
          editor,
          { type: 'bulleted-list', children: [] },
          {
            match: (n) => Element.isElement(n) && n.type === 'list-item',
          }
        );
        break;

      case 'check-list':
        // Convert each block to check-list-item
        Transforms.setNodes(
          editor,
          {
            type: 'check-list-item',
            checked: false,
          },
          {
            match: (n) =>
              Element.isElement(n) &&
              Editor.isBlock(editor, n) &&
              !voidNodeTypes.includes(n.type),
          }
        );
        // Wrap in check-list container
        Transforms.wrapNodes(
          editor,
          { type: 'check-list', children: [] },
          {
            match: (n) => Element.isElement(n) && n.type === 'check-list-item',
          }
        );
        break;

      default:
        // Default to paragraph
        Transforms.setNodes(
          editor,
          { type: 'paragraph' },
          {
            match: (n) =>
              Element.isElement(n) &&
              Editor.isBlock(editor, n) &&
              !voidNodeTypes.includes(n.type),
          }
        );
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
      const [node] = match;
      if ('type' in node) return node.type;
    }

    return null;
  },
  insertImage(editor: CustomEditor, url: string, alt?: string) {
    const image: CustomElement = {
      type: 'image',
      url,
      alt,
      children: [{ text: '' }],
    };
    Transforms.insertNodes(editor, image);
    Transforms.insertNodes(editor, {
      type: 'paragraph',
      children: [{ text: '' }],
    });
  },
};

export default SlateUtils;
