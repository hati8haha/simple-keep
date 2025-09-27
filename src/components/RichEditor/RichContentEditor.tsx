import { useRef, useEffect, useState } from 'react';
import { Checkbox } from '@/components/ui/checkbox';
import { ContentTypeSelector } from '@/components/ContentTypeSelector';

import { useEditContent } from '@/hooks';
import type { ContentItem, ContentType } from '@/type';

interface RichContentEditorProps {
  initialContent: ContentItem[];
  onChange: (content: ContentItem[]) => void;
  className?: string;
}

export function RichContentEditor({ 
  initialContent, 
  onChange, 
  className = '' 
}: RichContentEditorProps) {
  const [activeContentIndex, setActiveContentIndex] = useState<number | null>(null);
  
  const {
    content,
    focusState,
    convertContentType,

    handleEditParagraph,
    handleEditUnorderedList,
    handleEditCheckboxList,
    handleToggleCheckbox,
    handleParagraphKeyDown,
    handleUnorderedListKeyDown,
    handleCheckboxListKeyDown,

    setFocusState,
  } = useEditContent({ 
    initialContent, 
    onChange 
  });

  const inputRefs = useRef<Record<string, HTMLElement>>({});

  // Handle focus management
  useEffect(() => {
    if (focusState) {
      const key = focusState.itemIndex !== undefined 
        ? `${focusState.contentIndex}-${focusState.itemIndex}`
        : `${focusState.contentIndex}`;
      
      const element = inputRefs.current[key];
      if (element && element !== document.activeElement) {
        element.focus();
      }
      
      // Update active content index for content type selector
      setActiveContentIndex(focusState.contentIndex);
    }
  }, [focusState]);

  // Update DOM content when content changes (for programmatic updates like Enter key splits)
  useEffect(() => {
    content.forEach((item, index) => {
      if (item.type === 'paragraph') {
        const key = `${index}`;
        const element = inputRefs.current[key];
        if (element && element.textContent !== item.text && element !== document.activeElement) {
          element.textContent = item.text;
        }
      } else if (item.type === 'unordered-list') {
        item.items.forEach((listItem, itemIndex) => {
          const key = `${index}-${itemIndex}`;
          const element = inputRefs.current[key];
          if (element && element.textContent !== listItem && element !== document.activeElement) {
            element.textContent = listItem;
          }
        });
      } else if (item.type === 'checkbox-list') {
        item.items.forEach((checkboxItem, itemIndex) => {
          const key = `${index}-${itemIndex}`;
          const element = inputRefs.current[key];
          if (element && element.textContent !== checkboxItem.text && element !== document.activeElement) {
            element.textContent = checkboxItem.text;
          }
        });
      }
    });
  }, [content]);

  const handleOnChangeContentType = (newType: ContentType) => {
    if (activeContentIndex !== null) {
      convertContentType(activeContentIndex, newType);
    }
  };

  const renderParagraphItem = (item: ContentItem, index: number) => {
    if (item.type !== 'paragraph') return null;

    const key = `${index}`;

    return (
      <div
        key={index}
        ref={(el) => {
          if (el) {
            inputRefs.current[key] = el;
            // Set initial content if it's different from current content
            if (el.textContent !== item.text) {
              el.textContent = item.text;
            }
          }
        }}
        contentEditable
        onInput={(e) => {
          const newText = e.currentTarget.textContent || '';
          handleEditParagraph(index, newText);
        }}
        onKeyDown={(e) => handleParagraphKeyDown(e, index)}
        onFocus={() => {
          setFocusState({ contentIndex: index });
          setActiveContentIndex(index);
        }}
        className="flex-1 min-h-[2.5rem] resize-none border-none focus:ring-0 p-2 text-base outline-none"
        suppressContentEditableWarning={true}
      />
    );
  };

  const renderUnorderedListItem = (item: ContentItem, contentIndex: number) => {
    if (item.type !== 'unordered-list') return null;

    return (
      <ul key={contentIndex} className="relative group list-disc list-inside">
        {item.items.map((listItem, itemIndex) => {
          const key = `${contentIndex}-${itemIndex}`;
          
          return (
            <li key={itemIndex} className="flex items-start gap-2 mb-1">
              <span className="text-gray-600">•</span>
              <div
                ref={(el) => {
                  if (el) {
                    inputRefs.current[key] = el;
                    // Set initial content if it's different from current content
                    if (el.textContent !== listItem) {
                      el.textContent = listItem;
                    }
                  }
                }}
                contentEditable
                onInput={(e) => {
                  const newText = e.currentTarget.textContent || '';
                  handleEditUnorderedList(contentIndex, itemIndex, newText);
                }}
                onKeyDown={(e) => handleUnorderedListKeyDown(e, contentIndex, itemIndex)}
                onFocus={() => {
                  setFocusState({ contentIndex, itemIndex });
                  setActiveContentIndex(contentIndex);
                }}
                className="flex-1 border-none outline-none bg-transparent text-base"
                suppressContentEditableWarning={true}
              />
            </li>
          );
        })}
      </ul>
    );
  };

  const renderCheckboxListItem = (item: ContentItem, contentIndex: number) => {
    if (item.type !== 'checkbox-list') return null;

    return (
      <ul key={contentIndex} className="relative group">
        {item.items.map((checkboxItem, itemIndex) => {
          const key = `${contentIndex}-${itemIndex}`;
          
          return (
            <li key={itemIndex} className="flex items-center gap-2 mb-1">
              <Checkbox
                checked={checkboxItem.checked}
                onCheckedChange={() => handleToggleCheckbox(contentIndex, itemIndex)}
              />
              <div
                ref={(el) => {
                  if (el) {
                    inputRefs.current[key] = el;
                    // Set initial content if it's different from current content
                    if (el.textContent !== checkboxItem.text) {
                      el.textContent = checkboxItem.text;
                    }
                  }
                }}
                contentEditable
                onInput={(e) => {
                  const newText = e.currentTarget.textContent || '';
                  handleEditCheckboxList(contentIndex, itemIndex, newText);
                }}
                onKeyDown={(e) => handleCheckboxListKeyDown(e, contentIndex, itemIndex)}
                onFocus={() => {
                  setFocusState({ contentIndex, itemIndex });
                  setActiveContentIndex(contentIndex);
                }}
                className={`flex-1 border-none outline-none bg-transparent text-base ${
                  checkboxItem.checked ? 'line-through text-muted-foreground' : ''
                }`}
                suppressContentEditableWarning={true}
              />
            </li>
          );
        })}
      </ul>
    );
  };

  const renderContentItem = (item: ContentItem, index: number) => {
    switch (item.type) {
      case 'paragraph':
        return renderParagraphItem(item, index);
      case 'unordered-list':
        return renderUnorderedListItem(item, index);
      case 'checkbox-list':
        return renderCheckboxListItem(item, index);
      default:
        return null;
    }
  };

  return (
    <div className={`rich-content-editor ${className}`}>
      {/* Content Items */}
      <div className="space-y-4">
        {content.map((item, index) => renderContentItem(item, index))}
      </div>
      
      {/* Content Type Selector - only show when there's an active item */}
      {activeContentIndex !== null && (
        <ContentTypeSelector
          value={content[activeContentIndex]?.type || 'paragraph'}
          onChange={handleOnChangeContentType}
          className="mt-4"
        />
      )}
    </div>
  );
}