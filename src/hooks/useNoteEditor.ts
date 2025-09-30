import withChecklists from '@/slate/plugins/withChecklists';
import withImages from '@/slate/plugins/withImage';
import { useMemo } from 'react';
import { createEditor } from 'slate';
import { withHistory } from 'slate-history';
import { withReact } from 'slate-react';

const useNoteEditor = () => {
  const editor = useMemo(
    () => withImages(withChecklists(withHistory(withReact(createEditor())))),
    []
  );

  return editor;
};

export default useNoteEditor;
