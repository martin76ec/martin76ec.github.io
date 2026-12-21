import { FEATURED_PROJECT, FEATURED_VIDEO_ID, FEATURED_VIDEO_PITCH, FEATURED_VIDEO_TITLE, SECTIONS } from "@constants/defaults";
import { esProjects, projects } from "@constants/projects";
import youtubeVideos from "@constants/youtube-videos.json";
import { useStore } from "@nanostores/react";
import { ArrowRight, Play } from "lucide-react";
import { useState } from "react";
import { langStore } from "src/shared/stores/lang-store";
import { DotList, SectionHeader } from "./terminal-list";

function FeaturedVideo() {
  const lang = useStore(langStore);
  const [playing, setPlaying] = useState(false);
  const video = youtubeVideos.find((v) => v.videoId === FEATURED_VIDEO_ID) ?? youtubeVideos[0];
  if (!video) return null;

  return (
    <article className="flex flex-col border border-signal/60 bg-signal/[0.04]">
      <div className="relative aspect-video w-full overflow-hidden bg-black">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.videoId}?autoplay=1&rel=0`}
            title={video.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play: ${video.title}`}
            className="group absolute inset-0"
          >
            <img src={video.thumbnail} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
            <span className="absolute inset-0 flex items-center justify-center bg-black/35 transition-colors group-hover:bg-black/15">
              <span className="flex h-14 w-14 items-center justify-center border-2 border-signal bg-black/70 transition-transform group-hover:scale-105">
                <Play className="ml-1 h-6 w-6 fill-signal text-signal" />
              </span>
            </span>
          </button>
        )}
      </div>
      <div className="flex flex-col gap-2 p-5">
        <p className="text-xs uppercase tracking-wider text-signal">video</p>
        <p className="text-lg font-bold text-foreground md:text-xl" title={video.title}>
          {FEATURED_VIDEO_TITLE || video.title}
        </p>
        <p className="text-sm text-foreground/80 md:text-base">{FEATURED_VIDEO_PITCH[lang]}</p>
        <a
          href={video.link}
          target="_blank"
          rel="noreferrer"
          className="mt-1 flex w-fit items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          YouTube
          <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </article>
  );
}

function FeaturedResearch() {
  const lang = useStore(langStore);
  const project = (lang === "en" ? projects : esProjects).find((p) => p.name === FEATURED_PROJECT);
  if (!project) return null;

  return (
    <a
      href={project.link}
      target="_blank"
      rel="noreferrer"
      className="group flex flex-col border border-border transition-colors hover:border-foreground/40"
    >
      <div className="flex aspect-[2/1] w-full items-center justify-center overflow-hidden bg-white">
        <img src={project.image} alt={project.name} loading="lazy" decoding="async" className="h-full w-full object-contain" />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <p className="text-xs uppercase tracking-wider text-muted-foreground">research · hugging face</p>
        <p className="text-lg font-bold text-foreground md:text-xl">{project.name}</p>
        <p className="text-sm text-foreground/80 md:text-base">{project.tagline ?? project.description}</p>
        <DotList items={project.skills} className="mt-auto pt-2" />
        <span className="flex w-fit items-center gap-1 text-sm text-muted-foreground transition-colors group-hover:text-foreground">
          {lang === "en" ? "model card" : "ficha del modelo"}
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </a>
  );
}

export function Proof() {
  const lang = useStore(langStore);

  return (
    <section id="proof">
      <SectionHeader index="00" title={SECTIONS.proof[lang]} tag={SECTIONS.proofTag[lang]} />
      <div className="grid gap-4 py-6 xl:grid-cols-[3fr_2fr]">
        <FeaturedVideo />
        <FeaturedResearch />
      </div>
    </section>
  );
}
