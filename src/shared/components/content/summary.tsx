import { authorDesc, authorShort } from "@constants/aboutme";
import { FEATURED_PROJECT, MAX_BLOG_POSTS_HOME, MAX_VIDEOS_HOME, SECTIONS } from "@constants/defaults";
import { esExperiences, experiences } from "@constants/experience";
import { esProjects, projects } from "@constants/projects";
import { cn } from "@lib/utils";
import { useStore } from "@nanostores/react";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { langStore } from "src/shared/stores/lang-store";
import { ExperienceList } from "./experience";
import { ProjectList } from "./projects";
import { Proof } from "./proof";
import { SectionHeader } from "./terminal-list";
import { WritingList } from "./writing";

interface Props {
  className?: string;
}

function AboutRow() {
  const lang = useStore(langStore);
  const [open, setOpen] = useState(false);

  return (
    <div id="about" className="border-y border-border">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="group flex w-full items-center gap-6 py-5 text-left"
      >
        <h2 className="flex shrink-0 items-baseline gap-x-3 text-xl font-bold uppercase tracking-wider md:text-2xl">
          <span>04</span>
          <span className="text-muted-foreground">/</span>
          <span>{SECTIONS.about[lang]}</span>
        </h2>
        <span aria-hidden className="hidden h-10 w-px shrink-0 bg-border md:block" />
        <span className="flex-1 text-base text-foreground/90 md:text-lg">{authorShort[lang]}</span>
        <ArrowRight
          className={cn("h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1", open && "rotate-90 group-hover:translate-x-0")}
        />
      </button>
      {open && <p className="max-w-2xl pb-6 text-base leading-relaxed text-muted-foreground">{authorDesc[lang]}</p>}
    </div>
  );
}

export function Summary({ className }: Props) {
  const lang = useStore(langStore);

  return (
    <div className={cn("flex w-full flex-col gap-14 pb-[40vh]", className)}>
      <Proof />

      <section id="experience">
        <SectionHeader index="01" title={SECTIONS.experience[lang]} tag={SECTIONS.recent[lang]} />
        <ExperienceList value={lang === "en" ? experiences : esExperiences} />
      </section>

      <section id="projects">
        <SectionHeader index="02" title={SECTIONS.selectedWork[lang]} href="/projects" hrefLabel={SECTIONS.all[lang]} />
        <ProjectList value={(lang === "en" ? projects : esProjects).filter((p) => p.name !== FEATURED_PROJECT)} />
      </section>

      <section id="writing">
        <SectionHeader index="03" title={SECTIONS.writing[lang]} href="/blog" hrefLabel={SECTIONS.all[lang]} />
        <WritingList limit={MAX_BLOG_POSTS_HOME + MAX_VIDEOS_HOME} />
      </section>

      <AboutRow />
    </div>
  );
}
