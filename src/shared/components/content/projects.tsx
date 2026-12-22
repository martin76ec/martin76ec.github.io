import { Icon } from "@components/icon";
import type { Project, ProjectLink } from "@constants/projects";
import { cn } from "@lib/utils";
import { ArrowRight, Play, Star } from "lucide-react";
import { useState } from "react";
import { DotList, ListRow, Tile } from "./terminal-list";

/** Phone-sized promo video: shows the poster until clicked, then plays with sound. */
function AdPreview({ ad, name }: { ad: NonNullable<Project["ad"]>; name: string }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="project-card-accent-border relative aspect-[9/16] w-32 shrink-0 overflow-hidden border bg-black md:w-36">
      {playing ? (
        <video src={ad.src} poster={ad.poster} controls autoPlay playsInline className="h-full w-full object-cover" />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play the ${name} ad`}
          className="group/ad h-full w-full"
        >
          <img src={ad.poster} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
          <span className="absolute inset-0 flex items-center justify-center bg-black/30 transition-colors group-hover/ad:bg-black/10">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-black/60 backdrop-blur-sm">
              <Play className="ml-0.5 h-4 w-4 fill-white text-white" />
            </span>
          </span>
          <span className="absolute bottom-0 left-0 right-0 bg-black/60 py-1 text-center text-[11px] text-white">ad · 0:31</span>
        </button>
      )}
    </div>
  );
}

function LinkButtons({ links }: { links: ProjectLink[] }) {
  return (
    <div className="mt-3 flex flex-wrap items-center gap-2">
      {links.map((l) =>
        l.icon === "store" ? (
          <a
            key={l.href}
            href={l.href}
            target="_blank"
            rel="noreferrer"
            className="project-card-accent-badge inline-flex items-center gap-2 border px-3 py-1.5 text-sm transition-colors hover:bg-[color-mix(in_srgb,var(--project-accent)_15%,transparent)]"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            {l.label}
          </a>
        ) : (
          <a
            key={l.href}
            href={l.href}
            target="_blank"
            rel="noreferrer"
            aria-label={l.label}
            title={l.label}
            className="inline-flex items-center gap-2 border border-border px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:border-foreground/40 hover:text-foreground"
          >
            <Icon name={l.icon} className="h-4 w-4 fill-current" />
            {l.label}
          </a>
        )
      )}
    </div>
  );
}

export function FeaturedProjectCard({ project }: { project: Project }) {
  const accent = project.accentColor ?? "#5eeab4";
  const hasLinks = !!project.links?.length;

  const content = (
    <>
      <div className="project-card-accent-border flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden border md:h-36 md:w-36">
        <img src={project.image} alt={project.name} loading="lazy" decoding="async" className="h-full w-full object-cover" />
      </div>
      <span aria-hidden className="project-card-accent-border hidden h-24 w-px shrink-0 border-l sm:block" />
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex flex-wrap items-center gap-3">
          {hasLinks ? (
            <a href={project.link} target="_blank" rel="noreferrer" className="text-2xl font-bold text-foreground hover:underline md:text-3xl">
              {project.name}
            </a>
          ) : (
            <p className="text-2xl font-bold text-foreground md:text-3xl">{project.name}</p>
          )}
          <span className="project-card-accent-badge inline-flex items-center gap-1.5 border px-2 py-0.5 text-sm">
            <Star className="h-3.5 w-3.5 fill-current" />
            Featured
          </span>
        </div>
        <p className="text-base text-foreground md:text-lg">{project.tagline ?? project.description}</p>
        {project.highlights && <DotList items={project.highlights} max={6} />}
        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1">
          <DotList items={project.skills} />
          {project.kind && (
            <>
              <span aria-hidden className="h-4 w-px bg-border" />
              <span className="text-xs text-muted-foreground/60">{project.kind}</span>
            </>
          )}
        </div>
        {hasLinks && <LinkButtons links={project.links!} />}
      </div>
      {project.ad && <AdPreview ad={project.ad} name={project.name} />}
      {!hasLinks && !project.ad && (
        <ArrowRight
          className="hidden h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1 sm:block"
          style={{ color: accent }}
        />
      )}
    </>
  );

  const shared = {
    style: { "--project-accent": accent } as React.CSSProperties,
    className: "project-card-accent group flex flex-col gap-5 border p-5 transition-colors sm:flex-row sm:items-center md:gap-6 md:p-6",
  };

  return hasLinks ? (
    <div {...shared}>{content}</div>
  ) : (
    <a href={project.link} target="_blank" rel="noreferrer" {...shared}>
      {content}
    </a>
  );
}

export function ProjectRow({ project }: { project: Project }) {
  return (
    <ListRow
      href={project.link}
      tile={<Tile src={project.image} alt={project.name} imgClassName="object-cover p-0" />}
      aside={<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />}
    >
      <p className="text-base font-bold text-foreground md:text-lg">{project.name}</p>
      <p className="line-clamp-1 text-sm text-foreground/80">{project.description}</p>
      <DotList items={project.skills} />
    </ListRow>
  );
}

export function ProjectList({ value, className }: { value: Project[]; className?: string }) {
  const featured = value.filter((p) => p.featured);
  const rest = value.filter((p) => !p.featured);

  return (
    <div className={cn("flex w-full flex-col", className)}>
      <div className="flex flex-col gap-4 py-6">
        {featured.map((p) => (
          <FeaturedProjectCard key={p.name} project={p} />
        ))}
      </div>
      <div className="flex flex-col border-t border-border">
        {rest.map((p) => (
          <ProjectRow key={p.name} project={p} />
        ))}
      </div>
    </div>
  );
}
