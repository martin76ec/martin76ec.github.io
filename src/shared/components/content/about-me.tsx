import { Icon } from "@components/icon";
import { NavMenu } from "@components/nav-menu/nav-menu";
import { authorFocus, authorLocation, authorName, authorRole, authorTagline, socialLinks } from "@constants/aboutme";
import { cn } from "@lib/utils";
import { useStore } from "@nanostores/react";
import { langStore } from "src/shared/stores/lang-store";

interface Props {
  className?: string;
}

const SOCIALS = [
  { name: "github", href: socialLinks.github, label: "GitHub" },
  { name: "linkedin", href: socialLinks.linkedin, label: "LinkedIn" },
  { name: "monkeytype", href: socialLinks.monkeytype, label: "Monkeytype" },
  { name: "youtube", href: socialLinks.youtube, label: "YouTube" },
  { name: "huggingface", href: socialLinks.huggingface, label: "Hugging Face" },
] as const;

export function AboutMe({ className }: Props) {
  const lang = useStore(langStore);

  return (
    <div className={cn("flex h-full w-full flex-col gap-10", className)}>
      <div className="flex flex-col gap-3">
        <p className="text-sm text-muted-foreground">$ whoami</p>
        <h1 className="text-5xl font-bold leading-[1.05] md:text-6xl">{authorName}</h1>
        <div>
          <p className="text-xl md:text-2xl">{authorRole[lang]}</p>
          <p className="flex flex-wrap gap-x-2 text-base text-muted-foreground">
            <span className="whitespace-nowrap">[{authorLocation}]</span>
            <span className="whitespace-nowrap text-signal/90">[{authorFocus[lang]}]</span>
          </p>
        </div>
        <p className="mt-4 max-w-xs border-l border-border pl-5 text-base leading-relaxed text-foreground/90">
          {authorTagline[lang]}
        </p>
      </div>

      <NavMenu className="hidden lg:flex" />

      <div className="flex flex-col gap-6 border-y border-border py-6">
        <div className="flex items-center gap-5">
          {SOCIALS.map((s) => (
            <a key={s.name} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}>
              <Icon name={s.name} className="h-7 w-7 fill-muted-foreground transition-colors hover:fill-foreground" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
