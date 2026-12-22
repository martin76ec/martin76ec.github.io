import { authorDesc } from "@constants/aboutme";
import { FEATURED_PROJECT, MAX_BLOG_POSTS_HOME, MAX_VIDEOS_HOME, SECTIONS } from "@constants/defaults";
import { esExperiences, experiences } from "@constants/experience";
import { esProjects, projects } from "@constants/projects";
import { cn } from "@lib/utils";
import { useStore } from "@nanostores/react";
import { langStore } from "src/shared/stores/lang-store";
import { ExperienceList } from "./experience";
import { ProjectList } from "./projects";
import { Proof } from "./proof";
import { SectionHeader } from "./terminal-list";
import { WritingList } from "./writing";

interface Props {
  className?: string;
}

function AboutSection() {
  const lang = useStore(langStore);

  return (
    <section id="about">
      <SectionHeader index="04" title={SECTIONS.about[lang]} />
      <p className="max-w-2xl py-5 text-base leading-relaxed text-foreground/80">{authorDesc[lang]}</p>
    </section>
  );
}

export function Summary({ className }: Props) {
  const lang = useStore(langStore);

  return (
    <div className={cn("flex w-full flex-col gap-14 pb-[40vh]", className)}>
      <Proof />

      <section id="experience">
        <SectionHeader index="01" title={SECTIONS.experience[lang]} />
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

      <AboutSection />
    </div>
  );
}
