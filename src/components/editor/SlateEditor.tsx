import { useMemo, useCallback } from 'react';
import { createEditor, type Descendant } from 'slate';
import {
  Slate,
  Editable,
  withReact,
  type RenderElementProps,
} from 'slate-react';
import { withHistory } from 'slate-history';
import { Element } from './Element';
import { Toolbar } from './Toolbar';
import withChecklists from '@/slate/plugins/withChecklists';

interface SlateEditorProps {
  value: Descendant[];
  onChange: (value: Descendant[]) => void;
}

export const SlateEditor = ({ value, onChange }: SlateEditorProps) => {
  const editor = useMemo(
    () => withChecklists(withHistory(withReact(createEditor()))),
    []
  );

  const renderElement = useCallback(
    (props: RenderElementProps) => <Element {...props} />,
    []
  );

  return (
    <div className="slate-editor-container">
      <Slate editor={editor} initialValue={value} onChange={onChange}>
        <Toolbar />
        <Editable
          renderElement={renderElement}
          className="p-4 rounded min-h-[200px] max-h-[60vh] lg:max-h-[300px] overflow-y-auto focus:outline-none border-0"
        />
      </Slate>
    </div>
  );
};
