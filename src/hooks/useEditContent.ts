import type { ContentItem, ContentType, CheckboxItem } from "@/type";
import { useState, useCallback, useRef, useEffect } from "react";

interface FocusState {
    contentIndex: number;
    itemIndex?: number;
    cursorPosition?: number;
}

interface UseEditContentProps {
    initialContent: ContentItem[];
    onChange?: (content: ContentItem[]) => void;
}

export const useEditContent = ({ initialContent, onChange }: UseEditContentProps) => {
    const [content, setContent] = useState<ContentItem[]>(initialContent);
    const [focusState, setFocusState] = useState<FocusState | null>(null);

    const isInternalUpdate = useRef(false);

    useEffect(() => {
        if (isInternalUpdate.current) {
            isInternalUpdate.current = false;
            return;
        }
        onChange?.(content);
    }, [content, onChange]);

    // Helper functions
    const updateContentItem = useCallback((index: number, newItem: ContentItem) => {
        setContent(prevContent => {
            const updatedContent = [...prevContent];
            updatedContent[index] = newItem;
            return updatedContent;
        });
    }, []);

    const addContentItem = useCallback((newItem: ContentItem, insertIndex?: number) => {
        setContent(prevContent => {
            const actualIndex = insertIndex ?? prevContent.length;
            const newContent = [
                ...prevContent.slice(0, actualIndex),
                newItem,
                ...prevContent.slice(actualIndex)
            ];
            return newContent;
        });

        // Set focus to the new item
        const actualIndex = insertIndex ?? content.length;
        setFocusState({ contentIndex: actualIndex });
    }, [content.length]);

    const removeContentItem = useCallback((index: number) => {
        setContent(prevContent => {
            if (prevContent.length <= 1) return prevContent; // Don't remove if it's the only item
            return prevContent.filter((_, i) => i !== index);
        });

        // Adjust focus
        setFocusState(prev => {
            if (!prev || prev.contentIndex !== index) return prev;

            if (index === 0) {
                return { contentIndex: 0 };
            } else {
                return { contentIndex: index - 1 };
            }
        });
    }, []);


    // Content type conversion
    const convertContentType = useCallback((index: number, newType: ContentType) => {
        const currentItem = content[index];
        let newItem: ContentItem;

        switch (newType) {
            case 'paragraph': {
                if (currentItem.type === 'paragraph') return;
                const textContent = currentItem.type === 'unordered-list'
                    ? currentItem.items.join('\n')
                    : currentItem.type === 'checkbox-list'
                        ? currentItem.items.map(item => item.text).join('\n')
                        : '';
                newItem = { type: 'paragraph', text: textContent };
                break;
            }

            case 'unordered-list': {
                if (currentItem.type === 'unordered-list') return;
                const listItems = currentItem.type === 'paragraph'
                    ? currentItem.text.split('\n').filter(line => line.trim())
                    : currentItem.type === 'checkbox-list'
                        ? currentItem.items.map(item => item.text)
                        : [''];
                newItem = { type: 'unordered-list', items: listItems.length ? listItems : [''] };
                break;
            }

            case 'checkbox-list': {
                if (currentItem.type === 'checkbox-list') return;
                const checkboxItems: CheckboxItem[] = currentItem.type === 'paragraph'
                    ? currentItem.text.split('\n').filter(line => line.trim()).map(text => ({ text, checked: false }))
                    : currentItem.type === 'unordered-list'
                        ? currentItem.items.map(text => ({ text, checked: false }))
                        : [{ text: '', checked: false }];
                newItem = { type: 'checkbox-list', items: checkboxItems.length ? checkboxItems : [{ text: '', checked: false }] };
                break;
            }

            default:
                return;
        }

        updateContentItem(index, newItem);
    }, [content, updateContentItem]);

    // Helper function to move focus to previous/next content item
    const moveFocusBetweenContent = useCallback((direction: 'up' | 'down', currentIndex: number) => {
        const targetIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;
        
        if (targetIndex < 0 || targetIndex >= content.length) return false;

        const targetItem = content[targetIndex];
        let newFocusState: FocusState;

        if (targetItem.type === 'paragraph') {
            newFocusState = { 
                contentIndex: targetIndex, 
                cursorPosition: direction === 'up' ? undefined : 0 // End for up, start for down
            };
        } else if (targetItem.type === 'unordered-list' || targetItem.type === 'checkbox-list') {
            const targetItemIndex = direction === 'up' 
                ? targetItem.items.length - 1  // Last item when going up
                : 0;  // First item when going down
            newFocusState = { 
                contentIndex: targetIndex, 
                itemIndex: targetItemIndex,
                cursorPosition: direction === 'up' ? undefined : 0 // End for up, start for down
            };
        } else {
            return false;
        }

        setFocusState(newFocusState);
        return true;
    }, [content]);

    // Helper function to move focus within list items
    const moveFocusWithinList = useCallback((direction: 'up' | 'down', contentIndex: number, currentItemIndex: number) => {
        const currentItem = content[contentIndex];
        if (currentItem.type !== 'unordered-list' && currentItem.type !== 'checkbox-list') return false;

        const targetItemIndex = direction === 'up' ? currentItemIndex - 1 : currentItemIndex + 1;
        
        if (targetItemIndex < 0 || targetItemIndex >= currentItem.items.length) {
            // Move to adjacent content item
            return moveFocusBetweenContent(direction, contentIndex);
        }

        const newFocusState: FocusState = {
            contentIndex,
            itemIndex: targetItemIndex,
            cursorPosition: direction === 'up' ? undefined : 0 // End for up, start for down
        };

        setFocusState(newFocusState);
        return true;
    }, [content, moveFocusBetweenContent]);

    // Keyboard handlers
    const handleParagraphKeyDown = useCallback((e: React.KeyboardEvent, index: number) => {
        const currentItem = content[index];
        if (currentItem.type !== 'paragraph') return;

        if (e.key === 'ArrowUp') {
            e.preventDefault();
            moveFocusBetweenContent('up', index);
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            moveFocusBetweenContent('down', index);
        } else if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            const target = e.currentTarget as HTMLDivElement;
            const selection = window.getSelection();
            if (!selection || selection.rangeCount === 0) return;

            const range = selection.getRangeAt(0);
            const cursorPos = range.startOffset;

            // Get the actual text content from the element
            const text = target.textContent || '';

            // Split text at cursor position
            const beforeCursor = text.slice(0, cursorPos);
            const afterCursor = text.slice(cursorPos);

            // Update current item with text before cursor
            updateContentItem(index, { ...currentItem, text: beforeCursor });

            // Add new paragraph with text after cursor
            addContentItem({ type: 'paragraph', text: afterCursor }, index + 1);

        } else if (e.key === 'Backspace' && currentItem.text === '' && content.length > 1) {
            e.preventDefault();
            removeContentItem(index);
        }
    }, [content, updateContentItem, addContentItem, removeContentItem, moveFocusBetweenContent]);

    const handleUnorderedListKeyDown = useCallback((e: React.KeyboardEvent, contentIndex: number, itemIndex: number) => {
        const currentItem = content[contentIndex];
        if (currentItem.type !== 'unordered-list') return;

        if (e.key === 'ArrowUp') {
            e.preventDefault();
            moveFocusWithinList('up', contentIndex, itemIndex);
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            moveFocusWithinList('down', contentIndex, itemIndex);
        } else if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            const selection = window.getSelection();
            const currentText = currentItem.items[itemIndex];

            if (currentText === '' && itemIndex === currentItem.items.length - 1) {
                // Create new paragraph if last item is empty
                if (currentItem.items.length === 1) {
                    // Convert to paragraph if only one empty item
                    updateContentItem(contentIndex, { type: 'paragraph', text: '' });
                } else {
                    // Remove empty item and create paragraph
                    const newItems = currentItem.items.slice(0, -1);
                    updateContentItem(contentIndex, { ...currentItem, items: newItems });
                    addContentItem({ type: 'paragraph', text: '' }, contentIndex + 1);
                }
            } else {
                // Handle text splitting if cursor is in the middle of text
                if (selection && selection.rangeCount > 0) {
                    const range = selection.getRangeAt(0);
                    const cursorPos = range.startOffset;
                    const beforeCursor = currentText.slice(0, cursorPos);
                    const afterCursor = currentText.slice(cursorPos);

                    // Update current item with text before cursor
                    const updatedItems = [...currentItem.items];
                    updatedItems[itemIndex] = beforeCursor;

                    // Insert new item with text after cursor
                    const newItems = [
                        ...updatedItems.slice(0, itemIndex + 1),
                        afterCursor,
                        ...updatedItems.slice(itemIndex + 1)
                    ];
                    updateContentItem(contentIndex, { ...currentItem, items: newItems });
                    setFocusState({ contentIndex, itemIndex: itemIndex + 1 });
                } else {
                    // Add new list item at the end
                    const newItems = [
                        ...currentItem.items.slice(0, itemIndex + 1),
                        '',
                        ...currentItem.items.slice(itemIndex + 1)
                    ];
                    updateContentItem(contentIndex, { ...currentItem, items: newItems });
                    setFocusState({ contentIndex, itemIndex: itemIndex + 1 });
                }
            }

        } else if (e.key === 'Backspace' && currentItem.items[itemIndex] === '') {
            e.preventDefault();
            if (currentItem.items.length === 1) {
                // Remove entire list if only one empty item
                if (content.length > 1) {
                    removeContentItem(contentIndex);
                }
            } else {
                // Remove current item
                const newItems = currentItem.items.filter((_, i) => i !== itemIndex);
                updateContentItem(contentIndex, { ...currentItem, items: newItems });
                setFocusState({
                    contentIndex,
                    itemIndex: Math.max(0, itemIndex - 1)
                });
            }
        }
    }, [content, updateContentItem, addContentItem, removeContentItem, moveFocusWithinList]);

    const handleCheckboxListKeyDown = useCallback((e: React.KeyboardEvent, contentIndex: number, itemIndex: number) => {
        const currentItem = content[contentIndex];
        if (currentItem.type !== 'checkbox-list') return;

        if (e.key === 'ArrowUp') {
            e.preventDefault();
            moveFocusWithinList('up', contentIndex, itemIndex);
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            moveFocusWithinList('down', contentIndex, itemIndex);
        } else if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            const selection = window.getSelection();
            const currentText = currentItem.items[itemIndex].text;

            if (currentText === '' && itemIndex === currentItem.items.length - 1) {
                // Create new paragraph if last item is empty
                if (currentItem.items.length === 1) {
                    // Convert to paragraph if only one empty item
                    updateContentItem(contentIndex, { type: 'paragraph', text: '' });
                } else {
                    // Remove empty item and create paragraph
                    const newItems = currentItem.items.slice(0, -1);
                    updateContentItem(contentIndex, { ...currentItem, items: newItems });
                    addContentItem({ type: 'paragraph', text: '' }, contentIndex + 1);
                }
            } else {
                // Handle text splitting if cursor is in the middle of text
                if (selection && selection.rangeCount > 0) {
                    const range = selection.getRangeAt(0);
                    const cursorPos = range.startOffset;
                    const beforeCursor = currentText.slice(0, cursorPos);
                    const afterCursor = currentText.slice(cursorPos);

                    // Update current item with text before cursor
                    const updatedItems = [...currentItem.items];
                    updatedItems[itemIndex] = { ...updatedItems[itemIndex], text: beforeCursor };

                    // Insert new item with text after cursor
                    const newItems = [
                        ...updatedItems.slice(0, itemIndex + 1),
                        { text: afterCursor, checked: false },
                        ...updatedItems.slice(itemIndex + 1)
                    ];
                    updateContentItem(contentIndex, { ...currentItem, items: newItems });
                    setFocusState({ contentIndex, itemIndex: itemIndex + 1 });
                } else {
                    // Add new checkbox item at the end
                    const newItems = [
                        ...currentItem.items.slice(0, itemIndex + 1),
                        { text: '', checked: false },
                        ...currentItem.items.slice(itemIndex + 1)
                    ];
                    updateContentItem(contentIndex, { ...currentItem, items: newItems });
                    setFocusState({ contentIndex, itemIndex: itemIndex + 1 });
                }
            }

        } else if (e.key === 'Backspace' && currentItem.items[itemIndex].text === '') {
            e.preventDefault();
            if (currentItem.items.length === 1) {
                // Remove entire list if only one empty item
                if (content.length > 1) {
                    removeContentItem(contentIndex);
                }
            } else {
                // Remove current item
                const newItems = currentItem.items.filter((_, i) => i !== itemIndex);
                updateContentItem(contentIndex, { ...currentItem, items: newItems });
                setFocusState({
                    contentIndex,
                    itemIndex: Math.max(0, itemIndex - 1)
                });
            }
        }
    }, [content, updateContentItem, addContentItem, removeContentItem, moveFocusWithinList]);

    // Edit handlers
    const handleEditParagraph = useCallback((index: number, text: string) => {
        const currentItem = content[index];
        if (currentItem.type === 'paragraph') {
            updateContentItem(index, { ...currentItem, text });
        }
    }, [content, updateContentItem]);

    const handleEditUnorderedList = useCallback((contentIndex: number, itemIndex: number, text: string) => {
        const currentItem = content[contentIndex];
        if (currentItem.type === 'unordered-list') {
            const newItems = [...currentItem.items];
            newItems[itemIndex] = text;
            updateContentItem(contentIndex, { ...currentItem, items: newItems });
        }
    }, [content, updateContentItem]);

    const handleEditCheckboxList = useCallback((contentIndex: number, itemIndex: number, text: string) => {
        const currentItem = content[contentIndex];
        if (currentItem.type === 'checkbox-list') {
            const newItems = [...currentItem.items];
            newItems[itemIndex] = { ...newItems[itemIndex], text };
            updateContentItem(contentIndex, { ...currentItem, items: newItems });
        }
    }, [content, updateContentItem]);

    const handleToggleCheckbox = useCallback((contentIndex: number, itemIndex: number) => {
        const currentItem = content[contentIndex];
        if (currentItem.type === 'checkbox-list') {
            const newItems = [...currentItem.items];
            newItems[itemIndex] = {
                ...newItems[itemIndex],
                checked: !newItems[itemIndex].checked
            };
            updateContentItem(contentIndex, { ...currentItem, items: newItems });
        }
    }, [content, updateContentItem]);

    // Initialize with empty paragraph if no content
    useEffect(() => {
        if (content.length === 0) {
            setContent([{ type: 'paragraph', text: '' }]);
        }
    }, [content.length]);

    return {
        // State
        content,
        focusState,


        // Content manipulation
        addContentItem,
        removeContentItem,
        updateContentItem,
        convertContentType,

        // Edit handlers
        handleEditParagraph,
        handleEditUnorderedList,
        handleEditCheckboxList,
        handleToggleCheckbox,

        // Keyboard handlers
        handleParagraphKeyDown,
        handleUnorderedListKeyDown,
        handleCheckboxListKeyDown,

        // Focus management
        setFocusState,
    };
};

