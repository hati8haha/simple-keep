import { Checkbox } from '@/components/ui/checkbox';
import type { ContentItem } from '@/type';

interface RichContentRendererProps {
  content: ContentItem[];
  className?: string;
}

export function RichContentRenderer({ content, className = '' }: RichContentRendererProps) {
  const renderParagraphItem = (item: ContentItem) => {
    if (item.type !== 'paragraph') return null;

    return (
      <p className="text-base leading-relaxed whitespace-pre-wrap break-words">
        {item.text || <br />}
      </p>
    );
  };

  const renderUnorderedListItem = (item: ContentItem) => {
    if (item.type !== 'unordered-list') return null;

    return (
      <ul className="list-disc list-inside space-y-1 pl-2">
        {item.items.map((listItem, itemIndex) => (
          <li key={itemIndex} className="text-base leading-relaxed">
            <span className="ml-1">
              {listItem || <span className="text-muted-foreground italic">Empty item</span>}
            </span>
          </li>
        ))}
      </ul>
    );
  };

  const renderCheckboxListItem = (item: ContentItem) => {
    if (item.type !== 'checkbox-list') return null;

    return (
      <ul className="space-y-1">
        {item.items.map((checkboxItem, itemIndex) => (
          <li key={itemIndex} className="flex items-center gap-2">
            <Checkbox
              checked={checkboxItem.checked}
              disabled
              className="pointer-events-none"
            />
            <span
              className={`text-base leading-relaxed ${
                checkboxItem.checked 
                  ? 'line-through text-muted-foreground' 
                  : 'text-foreground'
              }`}
            >
              {checkboxItem.text || (
                <span className="text-muted-foreground italic">Empty item</span>
              )}
            </span>
          </li>
        ))}
      </ul>
    );
  };

  const renderContentItem = (item: ContentItem) => {
    switch (item.type) {
      case 'paragraph':
        return renderParagraphItem(item);
      case 'unordered-list':
        return renderUnorderedListItem(item);
      case 'checkbox-list':
        return renderCheckboxListItem(item);
      default:
        return null;
    }
  };

  if (!content || content.length === 0) {
    return (
      <div className={`rich-content-renderer ${className}`}>
        <p className="text-muted-foreground italic">No content</p>
      </div>
    );
  }

  return (
    <div className={`rich-content-renderer ${className}`}>
      <div className="space-y-3">
        {content.map((item, index) => (
          <div key={index}>
            {renderContentItem(item)}
          </div>
        ))}
      </div>
    </div>
  );
}