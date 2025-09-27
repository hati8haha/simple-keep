import * as React from "react";
import { Type, List, CheckSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { ContentType } from "@/type";

interface ContentTypeOption {
  readonly type: ContentType;
  readonly icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  readonly label: string;
  readonly ariaLabel: string;
}

interface ContentTypeSelectorProps {
  readonly value: ContentType;
  readonly onChange: (contentType: ContentType) => void;
  readonly className?: string;
  readonly disabled?: boolean;
}

/**
 * ContentTypeSelector is a reusable component for selecting content types.
 * 
 * @example
 * ```tsx
 * const [selectedType, setSelectedType] = useState<ContentType>("paragraph");
 * 
 * <ContentTypeSelector
 *   value={selectedType}
 *   onChange={setSelectedType}
 *   className="mb-4"
 * />
 * ```
 */

const CONTENT_TYPE_OPTIONS: readonly ContentTypeOption[] = [
  {
    type: "paragraph",
    icon: Type,
    label: "Paragraph",
    ariaLabel: "Select paragraph content type",
  },
  {
    type: "unordered-list",
    icon: List,
    label: "Unordered List",
    ariaLabel: "Select unordered list content type",
  },
  {
    type: "checkbox-list",
    icon: CheckSquare,
    label: "Checkbox List",
    ariaLabel: "Select checkbox list content type",
  },
] as const;

export function ContentTypeSelector({
  value,
  onChange,
  className,
  disabled = false,
}: ContentTypeSelectorProps): React.ReactElement {
  return (
    <div
      role="radiogroup"
      aria-label="Content type selector"
      className={cn("inline-flex rounded-lg border p-1", className)}
    >
      {CONTENT_TYPE_OPTIONS.map((option) => {
        const Icon = option.icon;
        const isSelected = value === option.type;

        return (
          <Button
            key={option.type}
            type="button"
            role="radio"
            aria-checked={isSelected}
            aria-label={option.ariaLabel}
            variant={isSelected ? "default" : "ghost"}
            size="sm"
            disabled={disabled}
            onClick={() => onChange(option.type)}
            className={cn(
              "relative transition-all duration-200",
              isSelected && "shadow-sm",
            )}
          >
            <Icon className="size-4" />
            <span className="sr-only">{option.label}</span>
          </Button>
        );
      })}
    </div>
  );
}