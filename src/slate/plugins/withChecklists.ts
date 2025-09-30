import {
  Editor,
  Range,
  Element as SlateElement,
  Point,
  Transforms,
} from 'slate';

const withChecklists = (editor: Editor) => {
  const { deleteBackward } = editor;

  editor.deleteBackward = (...args) => {
    const { selection } = editor;

    if (selection && Range.isCollapsed(selection)) {
      const [match] = Editor.nodes(editor, {
        match: (n) =>
          !Editor.isEditor(n) &&
          SlateElement.isElement(n) &&
          n.type === 'check-list-item',
      });

      if (match) {
        const [, path] = match;
        const start = Editor.start(editor, path);

        if (Point.equals(selection.anchor, start)) {
          Transforms.setNodes(editor, { type: 'paragraph' }, { at: path });

          if (path.length > 1) {
            Transforms.unwrapNodes(editor, {
              match: (n) =>
                !Editor.isEditor(n) &&
                SlateElement.isElement(n) &&
                n.type === 'check-list',
              split: true,
              at: path.slice(0, path.length - 1),
            });
          }

          return;
        }
      }
    }

    deleteBackward(...args);
  };

  return editor;
};

export default withChecklists;
