import { cn } from "@lib/utils";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

/** "01 / EXPERIENCE [recent]" header with a rule underneath, sticky inside the scroll panel. */
export function SectionHeader({
  index,
  title,
  tag,
  href,
  hrefLabel,
}: {
  index: string;
  title: string;
  tag?: string;
  href?: string;
  hrefLabel?: string;
}) {
  return (
    <div className="sticky top-0 z-20 flex items-baseline justify-between gap-4 border-b border-border bg-background pb-3 pt-2">
      <h2 className="flex flex-wrap items-baseline gap-x-3 text-xl font-bold uppercase tracking-wider md:text-2xl">
        <span>{index}</span>
        <span className="text-muted-foreground">/</span>
        <span>{title}</span>
        {tag && <span className="text-sm font-normal normal-case tracking-normal text-muted-foreground">[{tag}]</span>}
      </h2>
      {href && (
        <a
          href={href}
          className="flex shrink-0 items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          {hrefLabel}
          <ArrowRight className="h-3.5 w-3.5" />
        </a>
      )}
    </div>
  );
}

/** "AWS · Kubernetes · Terraform · Python +2" */
export function DotList({ items, max = 4, className }: { items: string[]; max?: number; className?: string }) {
  const shown = items.slice(0, max);
  const hidden = items.slice(max);
  return (
    <p className={cn("text-sm text-muted-foreground", className)}>
      {shown.map((item, i) => (
        <span key={item}>
          {i > 0 && <span className="mx-2 text-muted-foreground/50">·</span>}
          {item}
        </span>
      ))}
      {hidden.length > 0 && (
        <span title={hidden.join(", ")} className="ml-2 text-muted-foreground/60">
          +{hidden.length}
        </span>
      )}
    </p>
  );
}

/** Square tile holding a logo or thumbnail. */
export function Tile({ src, alt, className, imgClassName }: { src?: string; alt: string; className?: string; imgClassName?: string }) {
  return (
    <div
      className={cn(
        "flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-sm bg-muted/60 md:h-14 md:w-14",
        className
      )}
    >
      {src && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className={cn(
            "h-full w-full object-contain p-1.5 grayscale transition-[filter] duration-300 group-hover:grayscale-0",
            imgClassName
          )}
        />
      )}
    </div>
  );
}

/** One ruled row: [tile] | content ... aside. Renders as a link when href is given. */
export function ListRow({
  tile,
  aside,
  href,
  children,
}: {
  tile: ReactNode;
  aside?: ReactNode;
  href?: string;
  children: ReactNode;
}) {
  const body = (
    <div className="group flex items-center gap-4 border-b border-border py-5 transition-colors hover:bg-muted/20 md:gap-6">
      {tile}
      <span aria-hidden className="hidden h-12 w-px shrink-0 bg-border md:block" />
      <div className="flex min-w-0 flex-1 flex-col gap-1">{children}</div>
      {aside && <div className="hidden shrink-0 self-start pt-1 text-sm text-muted-foreground sm:block">{aside}</div>}
    </div>
  );

  return href ? (
    <a href={href} target="_blank" rel="noreferrer" className="block">
      {body}
    </a>
  ) : (
    body
  );
}
