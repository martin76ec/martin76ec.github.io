import { Icon } from "@components/icon";
import { NavMenu } from "@components/nav-menu/nav-menu";
import { authorLocation, authorName, authorRole, authorTagline, socialLinks } from "@constants/aboutme";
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

// LeWM (JEPA world model) training loop, drawn in the sidebar footer:
// encode frames, predict the next embedding from the action, MSE + SIGReg.
const LEWM_DIAGRAM = String.raw`
 o(t)   ─> [ ViT ] ─> z(t) ──┐
                             v
 a(t)   ───────────> [ AdaLN pred ]
                             │
                             v
                          ẑ(t+1)
                             ^ MSE
 o(t+1) ─> [ ViT ] ─> z(t+1) ┘
                        │
                        └─> SIGReg`.slice(1); // drop the leading newline

export function AboutMe({ className }: Props) {
  const lang = useStore(langStore);

  return (
    <div className={cn("flex h-full w-full flex-col gap-10", className)}>
      <div className="flex flex-col gap-3">
        <p className="text-sm text-muted-foreground">$ whoami</p>
        <h1 className="text-5xl font-bold leading-[1.05] md:text-6xl">{authorName}</h1>
        <div>
          <p className="text-xl md:text-2xl">{authorRole[lang]}</p>
          <p className="text-base text-muted-foreground">[{authorLocation}]</p>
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

      <figure className="mt-auto hidden select-none lg:block">
        <figcaption className="mb-2 text-xs text-muted-foreground/70">{"// lewm: jepa world model"}</figcaption>
        <pre aria-hidden className="text-[11px] leading-[1.3] text-muted-foreground/70">{LEWM_DIAGRAM}</pre>
      </figure>
    </div>
  );
}
