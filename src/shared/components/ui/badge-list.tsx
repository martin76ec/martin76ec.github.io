import { Badge, type BadgeProps } from "@components/ui/badge";
import { cn } from "@lib/utils";

interface BadgeListProps {
  items: string[];
  /** How many badges to show before collapsing the rest into a "+N" chip. */
  max?: number;
  className?: string;
  badgeProps?: Omit<BadgeProps, "children">;
}

export function BadgeList({ items, max = 4, className, badgeProps }: BadgeListProps) {
  const shown = items.slice(0, max);
  const hidden = items.slice(max);

  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {shown.map((item) => (
        <Badge key={item} {...badgeProps}>
          {item}
        </Badge>
      ))}
      {hidden.length > 0 && (
        <Badge variant="outline" title={hidden.join(", ")} className="text-muted-foreground">
          +{hidden.length}
        </Badge>
      )}
    </div>
  );
}
