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
    case 'check-list':
      return (
        <ul {...attributes} className="list-none m-0 p-0">
          {children}
        </ul>
      );
    case 'check-list-item':
      return (
        <li>
          <CheckListItemElement
            attributes={attributes}
            element={element}
            children={children}
          />
        </li>
      );
    case 'image':
      return (
        <div {...attributes} contentEditable={false} className="my-2">
          <img
            src={element.url}
            alt={element.alt || 'Image'}
            className="max-w-full h-auto rounded"
          />
        </div>
      );

    case 'paragraph':
    default:
      return <p {...attributes}>{children}</p>;
  }
};
