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

        // Set cursor position if specified
        if (focusState.cursorPosition !== undefined) {
          requestAnimationFrame(() => {
            const selection = window.getSelection();
            if (selection) {
              const range = document.createRange();
              const textNode = element.firstChild;
              
              if (textNode && textNode.nodeType === Node.TEXT_NODE) {
                const maxPos = textNode.textContent?.length || 0;
                const pos = Math.min(focusState.cursorPosition!, maxPos);
                range.setStart(textNode, pos);
                range.setEnd(textNode, pos);
              } else if (element.childNodes.length === 0) {
                range.setStart(element, 0);
                range.setEnd(element, 0);
              } else {
                range.selectNodeContents(element);
                if (focusState.cursorPosition === 0) {
                  range.collapse(true); // Start
                } else {
                  range.collapse(false); // End
                }
              }
              
              selection.removeAllRanges();
              selection.addRange(range);
            }
          });
        } else {
          // Default behavior: place cursor at end
          requestAnimationFrame(() => {
            const selection = window.getSelection();
            if (selection) {
              const range = document.createRange();
              range.selectNodeContents(element);
              range.collapse(false); // End
              selection.removeAllRanges();
              selection.addRange(range);
            }
          });
        }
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
      <p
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
                className={`flex-1 border-none outline-none bg-transparent text-base ${checkboxItem.checked ? 'line-through text-muted-foreground' : ''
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
      {/* Content Type Selector - only show when there's an active item */}
        <ContentTypeSelector
          value={activeContentIndex ? content[activeContentIndex]?.type : 'paragraph'}
          onChange={handleOnChangeContentType}
          disabled={activeContentIndex === null}
        />
      {/* Content Items */}
      <div className="space-y-4 mt-2">
        {content.map((item, index) => renderContentItem(item, index))}
      </div>
    </div>
  );
}