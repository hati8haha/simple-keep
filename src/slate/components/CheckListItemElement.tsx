import { useSlate, ReactEditor, type RenderElementProps } from 'slate-react';
import { Transforms } from 'slate';
import { Checkbox } from '@/components/ui/checkbox';
import type { CheckedState } from '@radix-ui/react-checkbox';
import type { CheckListItemElement as CheckListItemElementType } from '../types';

export const CheckListItemElement = ({
  attributes,
  children,
  element,
}: Omit<RenderElementProps, 'element'> & {
  element: CheckListItemElementType;
}) => {
  const editor = useSlate();

  const handleCheckboxChange = (checked: CheckedState) => {
    const path = ReactEditor.findPath(editor, element);
    Transforms.setNodes(editor, { checked: !!checked }, { at: path });
  };

  return (
    <div {...attributes} className="flex items-center gap-2">
      <Checkbox
        checked={element.checked}
        onCheckedChange={handleCheckboxChange}
        contentEditable={false}
      />
      <span
        className={`${element.checked ? 'line-through text-muted-foreground' : ''}`}
      >
        {children}
      </span>
    </div>
  );
};
