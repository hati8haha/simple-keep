// components/editor/Element.tsx
import type { RenderElementProps } from 'slate-react';
import { CheckListItemElement } from '@/slate/components/CheckListItemElement';

export const Element = ({
  attributes,
  children,
  element,
}: RenderElementProps) => {
  switch (element.type) {
    case 'bulleted-list':
      return (
        <ul {...attributes} className="list-disc list-inside">
          {children}
        </ul>
      );
    case 'list-item':
      return <li {...attributes}>{children}</li>;
    case 'check-list-item':
      return (
        <CheckListItemElement
          attributes={attributes}
          element={element}
          children={children}
        />
      );

    case 'paragraph':
    default:
      return <p {...attributes}>{children}</p>;
  }
};
