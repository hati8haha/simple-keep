import { useSlate } from 'slate-react';
import { cn } from '@/lib/utils';
import { Button } from '../ui/button';

import { Type, List, CheckSquare, Image } from 'lucide-react';
import type { CustomElementType } from '@/slate/types';
import SlateUtils from '@/slate/utils';

interface ContentTypeOption {
  readonly type: CustomElementType;
  readonly icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  readonly label: string;
  readonly ariaLabel: string;
}

const CONTENT_TYPE_OPTIONS: readonly ContentTypeOption[] = [
  {
    type: 'paragraph',
    icon: Type,
    label: 'Paragraph',
    ariaLabel: 'Select paragraph content type',
  },
  {
    type: 'bulleted-list',
    icon: List,
    label: 'Unordered List',
    ariaLabel: 'Select unordered list content type',
  },
  {
    type: 'check-list',
    icon: CheckSquare,
    label: 'Checkbox List',
    ariaLabel: 'Select checkbox list content type',
  },
] as const;

export const Toolbar = () => {
  const editor = useSlate();
  const activeType = SlateUtils.getCurrentBlockType(editor);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const url = reader.result as string;
      SlateUtils.insertImage(editor, url, file.name);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="flex items-center justify-start  px-2 py-1 gap-2">
      <div
        role="radiogroup"
        aria-label="Content type selector"
        className={cn('inline-flex rounded-lg border p-1')}
      >
        {CONTENT_TYPE_OPTIONS.map((option) => {
          const Icon = option.icon;
          const isSelected = activeType === option.type;

          return (
            <Button
              key={option.type}
              type="button"
              role="radio"
              aria-checked={isSelected}
              aria-label={option.ariaLabel}
              variant={isSelected ? 'default' : 'ghost'}
              size="sm"
              onMouseDown={(e) => {
                e.preventDefault();
                SlateUtils.setBlockType(editor, option.type);
              }}
              className={cn(
                'relative transition-all duration-200',
                isSelected && 'shadow-sm'
              )}
            >
              <Icon className="size-4" />
              <span className="sr-only">{option.label}</span>
            </Button>
          );
        })}
      </div>
      <Button asChild variant="outline" size="sm" className="p-2.5  h-full">
        <label title="Upload Image">
          <Image className="size-4" />
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden"
          />
          <span className="sr-only">Upload Image</span>
        </label>
      </Button>
    </div>
  );
};
