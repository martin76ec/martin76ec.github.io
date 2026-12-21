import { SECTIONS } from "@constants/defaults";
import { cn } from "@lib/utils";
import { useStore } from "@nanostores/react";
import { useEffect, useState } from "react";
import { langStore } from "src/shared/stores/lang-store";

interface Props {
  className?: string;
}

const ITEMS = [
  { id: "proof", label: SECTIONS.proof },
  { id: "experience", label: SECTIONS.experience },
  { id: "projects", label: SECTIONS.projects },
  { id: "writing", label: SECTIONS.writing },
  { id: "about", label: SECTIONS.about },
] as const;

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function NavMenu({ className }: Props) {
  const lang = useStore(langStore);
  const [activeId, setActiveId] = useState<string>(ITEMS[0].id);

  useEffect(() => {
    const container = document.getElementById("scroll-content");
    const targets = ITEMS.map((s) => document.getElementById(s.id)).filter((el): el is HTMLElement => el !== null);
    if (!container || targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length === 0) return;
        const topMost = visible.reduce((a, b) => (a.boundingClientRect.top <= b.boundingClientRect.top ? a : b));
        setActiveId(topMost.target.id);
      },
      { root: container, rootMargin: "0px 0px -70% 0px", threshold: 0 }
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className={cn("flex flex-col gap-3", className)}>
      {ITEMS.map((item, i) => {
        const active = activeId === item.id;
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={(e) => {
              e.preventDefault();
              scrollToSection(item.id);
            }}
            aria-current={active ? "true" : undefined}
            className={cn(
              "flex items-center gap-4 text-lg transition-colors",
              active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
            )}
          >
            <span
              aria-hidden
              className={cn("h-5 w-1.5 transition-colors", active ? "bg-signal" : "bg-transparent")}
            />
            <span>
              {String(i).padStart(2, "0")} / {item.label[lang]}
            </span>
          </a>
        );
      })}
    </nav>
  );
}
