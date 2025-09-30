import React from 'react';
import type { Descendant } from 'slate';
import { Checkbox } from './ui/checkbox';

interface ReadonlyElementProps {
  element: Descendant;
  index?: number;
}

const ReadonlyElement = ({ element, index = 0 }: ReadonlyElementProps) => {
  if (!('type' in element)) {
    return <span key={index}>{element.text}</span>;
  }
  let children = null;
  if (element.children) {
    children = element.children.map((child, i) => {
      if ('text' in child) {
        return <React.Fragment key={i}>{child.text}</React.Fragment>;
      }
      return (
        <ReadonlyElement key={i} element={child as Descendant} index={i} />
      );
    });
  }

  switch (element.type) {
    case 'bulleted-list':
      return (
        <ul key={index} className="list-disc list-inside">
          {children}
        </ul>
      );

    case 'list-item':
      return <li key={index}>{children}</li>;

    case 'check-list':
      return (
        <ul key={index} className="list-none m-0 p-0">
          {children}
        </ul>
      );

    case 'check-list-item':
      return (
        <li key={index} className="flex items-center gap-2">
          <Checkbox checked={element.checked} contentEditable={false} />
          <span
            className={`${element.checked ? 'line-through text-muted-foreground' : ''}`}
          >
            {children}
          </span>
        </li>
      );
    case 'image':
      return (
        <div contentEditable={false} key={index} className="my-2">
          <img
            src={element.url}
            alt={element.alt || 'Image'}
            className="max-w-full h-auto rounded"
          />
        </div>
      );

    case 'paragraph':
    default:
      return <p key={index}>{children}</p>;
  }
};

export default ReadonlyElement;
