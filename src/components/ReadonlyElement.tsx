import React from 'react';
import type { Descendant } from 'slate';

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

    case 'check-list-item':
      return (
        <div key={index} className="flex items-start gap-2 my-1">
          <input
            type="checkbox"
            checked={element.checked || false}
            disabled
            className="mt-1 cursor-default"
            readOnly
          />
          <span className="flex-1">{children}</span>
        </div>
      );

    case 'paragraph':
    default:
      return <p key={index}>{children}</p>;
  }
};

export default ReadonlyElement;
