import { useCallback } from 'react';
import type { Descendant } from 'slate';
import { Slate, Editable, type RenderElementProps } from 'slate-react';
import { Element } from './Element';
import { Toolbar } from './Toolbar';
import type { CustomEditor } from '@/slate/types';

interface SlateEditorProps {
  editor: CustomEditor;
  value: Descendant[];
  onChange: (value: Descendant[]) => void;
  editorKey?: number;
}

export const SlateEditor = ({
  editor,
  value,
  onChange,
  editorKey,
}: SlateEditorProps) => {
  const renderElement = useCallback(
    (props: RenderElementProps) => <Element {...props} />,
    []
  );

  return (
    <div className="slate-editor-container">
      <Slate
        editor={editor}
        initialValue={value}
        onChange={onChange}
        key={editorKey}
      >
        <Toolbar />
        <Editable
          renderElement={renderElement}
          className="p-4 rounded min-h-[200px] max-h-[60vh] lg:max-h-[300px] overflow-y-auto focus:outline-none border-0"
        />
      </Slate>
    </div>
  );
};
